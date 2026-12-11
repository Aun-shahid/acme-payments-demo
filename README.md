# Acme Payments (Doc Drift demo)

A tiny payments service used to demo [Doc Drift](https://github.com/Aun-shahid/doc-drift).

Its docs live in Confluence. The workflow in `.github/workflows/doc-drift.yml` sends every pull request and every push to `main` to Doc Drift, which comments on the PR with any doc sentences the change makes wrong.

Try it: open a PR from `feature/PAY-42-v2-payments`. It renames `/v1/charges` to `/v2/payments`, switches amounts to cents, renames `PAYMENTS_API_KEY`, lowers the rate limit and renames `--dry-run`.
