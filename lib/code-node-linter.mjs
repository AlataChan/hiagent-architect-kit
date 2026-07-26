import { spawnSync } from "node:child_process";

const AST_PROBE = String.raw`
import ast
import json
import sys

source = sys.stdin.read()
result = {
    "syntax_error": None,
    "handler_count": 0,
    "handler_signature_ok": False,
    "unpack_ok": False,
    "keyword_handler_call": False,
    "return_params": False,
    "direct_index": False,
    "get_without_default": False,
    "bypass_direct_get": False,
}

try:
    tree = ast.parse(source)
except SyntaxError as error:
    result["syntax_error"] = f"{error.msg} (line {error.lineno})"
    print(json.dumps(result))
    raise SystemExit(0)

handlers = [
    node for node in tree.body
    if isinstance(node, ast.FunctionDef)
    and node.name == "handler"
]
result["handler_count"] = len(handlers)

for node in ast.walk(tree):
    if (
        isinstance(node, ast.Call)
        and isinstance(node.func, ast.Name)
        and node.func.id == "handler"
        and node.keywords
    ):
        result["keyword_handler_call"] = True

if len(handlers) == 1:
    handler = handlers[0]
    args = handler.args
    positional = [*args.posonlyargs, *args.args]
    result["handler_signature_ok"] = (
        len(positional) == 1
        and positional[0].arg == "input"
        and not args.vararg
        and not args.kwonlyargs
        and not args.kwarg
        and len(args.defaults) == 1
        and isinstance(args.defaults[0], ast.Constant)
        and args.defaults[0].value == ""
    )

    parents = {}
    for parent in ast.walk(handler):
        for child in ast.iter_child_nodes(parent):
            parents[child] = parent

    unpack_nodes = set()
    executable_body = list(handler.body)
    if (
        executable_body
        and isinstance(executable_body[0], ast.Expr)
        and isinstance(executable_body[0].value, ast.Constant)
        and isinstance(executable_body[0].value.value, str)
    ):
        executable_body = executable_body[1:]

    if executable_body:
        node = executable_body[0]
        if isinstance(node, ast.Assign) and len(node.targets) == 1:
            target = node.targets[0]
            value = node.value
            is_unpack = (
                isinstance(target, ast.Name)
                and target.id == "params"
                and isinstance(value, ast.IfExp)
                and isinstance(value.test, ast.Call)
                and isinstance(value.test.func, ast.Name)
                and value.test.func.id == "isinstance"
                and len(value.test.args) == 2
                and isinstance(value.test.args[0], ast.Name)
                and value.test.args[0].id == "input"
                and isinstance(value.test.args[1], ast.Name)
                and value.test.args[1].id == "dict"
                and isinstance(value.body, ast.Name)
                and value.body.id == "input"
                and isinstance(value.orelse, ast.Dict)
                and not value.orelse.keys
            )
            if is_unpack:
                result["unpack_ok"] = True
                unpack_nodes.update(ast.walk(node))

    for node in ast.walk(handler):
        if (
            isinstance(node, ast.Return)
            and isinstance(node.value, ast.Name)
            and node.value.id == "params"
        ):
            result["return_params"] = True

        if (
            isinstance(node, ast.Subscript)
            and isinstance(node.value, ast.Name)
            and node.value.id in {"input", "params"}
        ):
            result["direct_index"] = True

        if (
            isinstance(node, ast.Call)
            and isinstance(node.func, ast.Attribute)
            and isinstance(node.func.value, ast.Name)
            and node.func.value.id == "params"
            and node.func.attr == "get"
            and (len(node.args) != 2 or node.keywords)
        ):
            result["get_without_default"] = True

        if (
            isinstance(node, ast.Name)
            and isinstance(node.ctx, ast.Load)
            and node.id in {"input", "params"}
            and node not in unpack_nodes
        ):
            parent = parents.get(node)
            allowed_params_get = (
                node.id == "params"
                and isinstance(parent, ast.Attribute)
                and parent.value is node
                and parent.attr == "get"
                and isinstance(parents.get(parent), ast.Call)
                and parents[parent].func is parent
            )
            if not allowed_params_get:
                result["bypass_direct_get"] = True

print(json.dumps(result))
`;

function runAstProbe(source) {
  for (const command of [process.env.PYTHON, "python3", "python"].filter(Boolean)) {
    const probe = spawnSync(command, ["-c", AST_PROBE], {
      input: source,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    });
    if (probe.error?.code === "ENOENT") continue;
    if (probe.status !== 0) {
      return {
        error:
          probe.stderr?.trim().split(/\r?\n/).at(-1) ??
          "Python AST probe failed",
      };
    }
    try {
      return { facts: JSON.parse(probe.stdout) };
    } catch {
      return { error: "Python AST probe returned invalid output" };
    }
  }
  return {
    error: "No Python interpreter found; cannot validate HiAgent Code syntax.",
  };
}

/**
 * Validate the runtime contract used by HiAgent Python Code nodes.
 */
export function lintHiAgentPython(source) {
  const errors = [];
  const probe = runAstProbe(source);

  if (probe.error) {
    errors.push(probe.error);
    return { valid: false, errors };
  }

  const facts = probe.facts;
  if (facts.syntax_error) {
    errors.push(`Invalid Python syntax: ${facts.syntax_error}`);
    return { valid: false, errors };
  }

  if (facts.handler_count === 0) {
    errors.push('Missing HiAgent entry function def handler(input=""):');
  } else if (facts.handler_count !== 1 || !facts.handler_signature_ok) {
    errors.push(
      'handler must use a single-parameter entry def handler(input=""):; multi-parameter signatures are forbidden.',
    );
  }

  if (facts.handler_count === 1 && !facts.unpack_ok) {
    errors.push(
      "handler must first unpack with params = input if isinstance(input, dict) else {}.",
    );
  }
  if (facts.keyword_handler_call) {
    errors.push(
      "Tests must call handler({...}) to mirror runtime; keyword multi-arg calls like handler(query=...) are forbidden.",
    );
  }
  if (facts.return_params) {
    errors.push(
      "Do not return the merged params object; unpack configured inputs with params.get(...) and construct outputs explicitly.",
    );
  }
  if (facts.direct_index) {
    errors.push(
      'Do not index input/params directly; read fields with params.get("name", default).',
    );
  }
  if (facts.get_without_default) {
    errors.push(
      'Every params.get(...) must provide an explicit default, e.g. params.get("query", "").',
    );
  }
  if (facts.bypass_direct_get) {
    errors.push(
      'Business inputs may only be read via params.get("name", default); input.get, params aliases, or passing params wholesale are forbidden.',
    );
  }

  return { valid: errors.length === 0, errors };
}
