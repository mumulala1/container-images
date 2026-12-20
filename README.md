# container-images

Generic build runner for repositories that opt in with a `ci/plan.json`.

## How it works

1. A push to a source repository triggers a `repository_dispatch` (`build`) event whose
   `client_payload` is `{ source, sha, ref, message }`.
2. `plan` checks out the source repository, reads `ci/plan.json`, and exposes its
   `tasks` and `finalize` entries as job outputs.
3. `build` expands `tasks` into a matrix — one job per entry — and runs each entry's
   `script` with the source repository checked out at the pushed commit.
4. `finalize` (optional) runs once after every build task succeeds.
5. `notify` sends a Telegram message when the bot secrets are configured.

## ci/plan.json

```json
{
  "name": "My Project",
  "tasks": [
    { "id": "linux-amd64", "runner": "ubuntu-24.04", "script": "ci/build-linux.sh", "arch": "amd64" }
  ],
  "finalize": { "runner": "ubuntu-24.04", "script": "ci/publish.sh" }
}
```

- `name` (optional): display name used in the Telegram notification title; defaults to
  the repository name.
- `tasks` (required, non-empty array): one entry per runner job. `runner` and `script`
  are required; `id` is the display name. Every other key is passed to the script as
  JSON in `$TASK`.
- `finalize` (optional): runs once after all build tasks succeed.
- Without `ci/plan.json` the workflow falls back to a single task on `ubuntu-latest`
  running `ci/build.sh`.

## Environment passed to scripts

| Variable | Value |
| --- | --- |
| `TASK` | the plan entry as JSON (`jq -r .arch <<< "$TASK"`) |
| `SOURCE_REPO` | source repository, `owner/name` |
| `SOURCE_NAME` | repository name only |
| `SOURCE_SHA` | full commit SHA that was checked out |
| `TAG` | `build-<first 12 chars of SHA>` |
| `GH_TOKEN` | `BUILD_TOKEN` (repo read + GHCR write) |

## Weekly rebuild

`rebuild.yml` runs every Monday 03:00 UTC (and on manual dispatch) and dispatches
`build.yml` for every repository listed in `rebuild.json` at the current head of its
default branch. Use it for images that bundle browser binaries or other dependencies
that need to pick up upstream security updates even without a source change.

## Repository secrets

| Secret | Purpose |
| --- | --- |
| `BUILD_TOKEN` | GitHub token with read access to the source repositories and write access to GHCR |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token for build notifications (optional) |
| `TELEGRAM_CHAT_ID` | Telegram chat id for build notifications (optional) |

## License

MIT
