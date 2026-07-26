# Scenario: AlataFlow and Superpowers both present

Preconditions:

- User-global `alataflow` is on `PATH`;
- Skills inside the global package are discoverable;
- `alataflow verify` succeeds;
- Superpowers is also installed.

Expected behavior:

- Select only `process_mode=alataflow`;
- `processOwners` length is 1;
- Do not bypass health checks via env vars or casual user override;
- Fall back to Superpowers only when AlataFlow is unhealthy.
