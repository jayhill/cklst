# AGENTS.md

This file gives coding agents the minimum repo context needed to work safely in this generated application repository.

## Start Here

- Read `README.md` first for setup status and deployment expectations.
- Check `.github/workflows/` before changing Terraform, deployment, or release behavior.
- Treat `infra/terraform/bootstrap` as one-time local setup. Regular infrastructure and app delivery should run through GitHub Actions after the repository is connected to GitHub.
- If this repo is freshly generated, the immediate hand-off is: finish local bootstrap if needed, commit the repo, push it to `jayhill/cklst`, set the required Actions variables, and let the workflows run.

## Fresh Repo Checklist

1. Complete local bootstrap and Terraform if the AWS trust path is not ready yet.
2. Commit everything in this repository and push the initial branch.
3. Set the required GitHub Actions variables before expecting AWS-authenticated workflows to succeed.
4. Run or inspect `PR Checks`, `Terraform Org`, and `Deploy` to confirm GitHub-backed provisioning and deployments work.

## Repository Map

- `frontend/`: Vite/React application.
- `serverless/infra`: shared app resources and outputs.
- `serverless/app`: browser-facing HTTP API.
- `serverless/ws`: browser-facing WebSocket API.
- `serverless/api`: third-party REST API.
- `infra/terraform/bootstrap`: per-account bootstrap roles, OIDC trust, and backend access.
- `infra/terraform/org`: org account DNS and shared org-level resources.
- `infra/terraform/dev`: dev environment infrastructure.
- `infra/terraform/prod`: prod environment infrastructure.
- `shared/`: code shared across services.

## Working Rules

- Keep implementation in TypeScript.
- Keep Lambda handlers thin and move reusable logic into `src/components`.
- Follow the existing `src/` and `tests/` sibling layout inside each package.
- Preserve the `org`, `dev`, and `prod` account model and existing resource naming.
- When changing API, auth, or infrastructure behavior, update the matching docs, tests, and dependent app code in the same change.
- Do not move local bootstrap steps into GitHub Actions.

## Delivery Model

- `PR Checks` runs lint, typecheck, unit tests, and Terraform plans.
- Pushes to `main` drive dev provisioning and deployment.
- Pushes to `live` drive prod provisioning and deployment and create a release.
- Manual workflows exist for targeted deploys when branch-based automation is not the right tool.
- Workflows depend on repository variables such as `DOMAIN`, `ROUTE53_ZONE_ID`, `ORG_DEPLOY_ROLE_ARN`, `DEV_DEPLOY_ROLE_ARN`, `PROD_DEPLOY_ROLE_ARN`, `ORG_ROUTE53_ROLE_ARN`, and optionally `AWS_SIGNIN_START_URL`.

## Testing Expectations

- Prefer unit and component tests around reusable service logic.
- Keep direct handler tests light unless handlers contain meaningful branching.
- Use `tests/integration/` only when cross-service behavior needs coverage.

## Common Commands

```bash
npm ci
npm run check
npm run compose:deploy:dev
npm run compose:deploy:prod
```
