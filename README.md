# container-images

Container image build pipelines powered by GitHub Actions.

## Workflows

| Workflow | File | Triggers |
| --- | --- | --- |
| Build image | `.github/workflows/build.yml` | `repository_dispatch` (`build`), `workflow_dispatch` |

The workflow checks out the source repository, runs its test suite, builds a `linux/amd64`
image, smoke-tests it, and publishes it to GitHub Container Registry.

## Repository secrets

| Secret | Purpose |
| --- | --- |
| `BUILD_TOKEN` | GitHub token with read access to the source repository and write access to GHCR |
| `SOURCE_REPO` | Source repository, e.g. `owner/name` |
| `IMAGE_NAME` | Full image name, e.g. `ghcr.io/owner/name` |
| `GHCR_USER` | Account used to log in to GHCR |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token for build notifications (optional) |
| `TELEGRAM_CHAT_ID` | Telegram chat id for build notifications (optional) |

## License

MIT
