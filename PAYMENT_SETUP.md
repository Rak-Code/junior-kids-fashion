# PayU Payment Setup

## Required accounts and credentials

1. Create/activate a PayU India merchant account and enable test mode.
2. In the PayU dashboard, obtain the **merchant key** and **merchant salt** for the test environment. Keep the salt private; never add it to a `VITE_` variable or browser code.
3. Create a Firebase service account for the `junior-kids-fashion-week` project. Store its project ID, client email, and private key only as server environment variables. Do not commit the service-account JSON file.
4. Configure the app to run on a Node.js server runtime. This server integration uses Firebase Admin SDK and Node crypto.

## Local environment

The ignored `.env` file has placeholders for the required values:

- `PAYU_ENV=test`
- `PAYU_MERCHANT_KEY` — PayU test merchant key
- `PAYU_MERCHANT_SALT` — PayU test merchant salt
- `APP_BASE_URL` — public base URL of the application, with no trailing slash
- `FIREBASE_ADMIN_PROJECT_ID` — Firebase project ID
- `FIREBASE_ADMIN_CLIENT_EMAIL` — service account client email
- `FIREBASE_ADMIN_PRIVATE_KEY` — service account private key; preserve the `\\n` line breaks in the `.env` value

For production, set `PAYU_ENV=production` and use the production key and salt. Set `APP_BASE_URL` to the production HTTPS origin. Never use test credentials in production.

## Callback URL and local testing

PayU sends a server-to-server form POST to `/api/payment/callback`. The callback URL is generated from `APP_BASE_URL`. PayU must be able to reach it over HTTPS; `localhost` is not reachable by PayU. For local end-to-end testing, use a temporary HTTPS tunnel and set `APP_BASE_URL` to that tunnel's public origin.

The app creates the PayU request hash on the server, using the fixed registration amount of ₹500. The callback hash and the transaction's stored user, product, and amount are checked before the server marks the user as paid. Do not add a client-side payment-success update to Firestore.

## Payment flow

1. A signed-in user submits the registration details.
2. The server verifies the Firebase ID token, stores a pending payment attempt, and returns signed PayU Hosted Checkout fields.
3. The browser POSTs those fields to PayU Hosted Checkout.
4. PayU POSTs the result to the callback endpoint.
5. The server validates PayU's response hash and transaction details, then updates the payment attempt and user record using Firebase Admin.
6. Successful payments return to `/dashboard`; unsuccessful payments return to `/payment`.

## Firebase Admin service account

Use a dedicated service account with the minimum permissions required to verify Firebase ID tokens and access the app's Firestore database. Add its credentials through your hosting provider's secret/environment-variable settings for deployment. Restrict access to the private key and rotate it if it is ever exposed.

## Testing checklist

- Configure PayU test key and salt, and Firebase Admin credentials.
- Use a public HTTPS callback URL when testing PayU end to end.
- Confirm payment initiation rejects requests without a valid signed-in Firebase ID token.
- Confirm successful PayU test payments set `users/{uid}.paymentStatus` to `verified` and record the PayU payment ID.
- Confirm failed/cancelled payments do not set the account to verified.
- Confirm requests with invalid response hashes or mismatched amounts are rejected.
- Confirm the `paymentAttempts` collection is not readable or writable from client Firestore SDKs; Firebase Admin writes are server-only.

## References

- PayU hash generation and response verification: https://docs.payu.in/docs/generate-hash-payu-hosted
- PayU Dashboard: https://dashboard.payu.in/
