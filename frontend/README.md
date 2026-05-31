# Frontend

Vite + React + TypeScript application deployed to S3 + CloudFront.

## What It Demonstrates

- Cognito sign-in
- Role-aware UI (`admin` vs `user`)
- HTTP call to `app-api`
- WebSocket subscription to `app-ws`
- DynamoDB-backed hello message flow via backend

## Environment Variables

Required for build/runtime:

- `VITE_APP_API_URL`
- `VITE_APP_WS_URL`
- `VITE_COGNITO_USER_POOL_ID`
- `VITE_COGNITO_APP_CLIENT_ID`
- `VITE_AWS_REGION`

## Commands

```bash
npm run dev --workspace @cklst/frontend
npm run lint --workspace @cklst/frontend
npm run typecheck --workspace @cklst/frontend
npm run test --workspace @cklst/frontend
npm run build --workspace @cklst/frontend
```
