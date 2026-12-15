import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const REGISTRATION_FEE = "500.00";
const PRODUCT_INFO = "Junior Kids Fashion Week Registration";

type PayUFields = Record<string, string>;

function getPayUConfig() {
  const key = process.env.PAYU_MERCHANT_KEY;
  const salt = process.env.PAYU_MERCHANT_SALT;
  const isProduction = process.env.PAYU_ENV === "production";

  if (!key || !salt) {
    throw new Error("PayU merchant key and salt are not configured on the server");
  }

  return {
    key,
    salt,
    action: isProduction
      ? "https://secure.payu.in/_payment"
      : "https://test.payu.in/_payment",
  };
}

function getAdminServices() {
  const { cert, getApps, initializeApp } = require("firebase-admin/app");
  const { getAuth } = require("firebase-admin/auth");
  const { getFirestore } = require("firebase-admin/firestore");
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Firebase Admin credentials are not configured on the server");
  }

  const app = getApps()[0] ?? initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
    projectId,
  });

  return { auth: getAuth(app), db: getFirestore(app) };
}

function sha512(value: string) {
  return createHash("sha512").update(value, "utf8").digest("hex");
}

function constantTimeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left.toLowerCase(), "utf8");
  const rightBuffer = Buffer.from(right.toLowerCase(), "utf8");
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function safeField(value: unknown, name: string, maxLength: number) {
  if (typeof value !== "string" || value.trim().length === 0 || value.length > maxLength) {
    throw new Error(`Invalid ${name}`);
  }
  return value.trim();
}

function generateRequestHash(fields: PayUFields, salt: string) {
  const hashString = [
    fields.key,
    fields.txnid,
    fields.amount,
    fields.productinfo,
    fields.firstname,
    fields.email,
    fields.udf1,
    fields.udf2,
    fields.udf3,
    fields.udf4,
    fields.udf5,
    "",
    "",
    "",
    "",
    "",
    salt,
  ].join("|");

  return sha512(hashString);
}

function verifyResponseHash(fields: PayUFields, salt: string) {
  const reverseHash = fields.additional_charges
    ? `${fields.additional_charges}|${salt}|${fields.status}||||||${fields.udf5}|${fields.udf4}|${fields.udf3}|${fields.udf2}|${fields.udf1}|${fields.email}|${fields.firstname}|${fields.productinfo}|${fields.amount}|${fields.txnid}|${fields.key}`
    : `${salt}|${fields.status}||||||${fields.udf5}|${fields.udf4}|${fields.udf3}|${fields.udf2}|${fields.udf1}|${fields.email}|${fields.firstname}|${fields.productinfo}|${fields.amount}|${fields.txnid}|${fields.key}`;

  return Boolean(fields.hash) && constantTimeEqual(sha512(reverseHash), fields.hash);
}

export async function createPayUPaymentSession(
  request: Request,
  input: Record<string, unknown>,
) {
  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) throw new Error("Sign in before starting payment");

  const { auth, db } = getAdminServices();
  const decodedToken = await auth.verifyIdToken(token);
  const user = await auth.getUser(decodedToken.uid);
  const email = user.email;
  if (!email) throw new Error("A verified email address is required for payment");

  const phone = safeField(input.phone, "phone", 30);
  const address = safeField(input.address, "address", 300);
  const businessName = safeField(input.businessName, "business name", 120);
  const businessType = safeField(input.businessType, "business type", 100);
  const firstname = safeField(user.displayName || input.displayName || "Participant", "name", 100);
  const transactionId = randomBytes(12).toString("hex");
  const config = getPayUConfig();
  const baseUrl = process.env.APP_BASE_URL || new URL(request.url).origin;
  const callbackUrl = new URL("/api/payment/callback", baseUrl).toString();

  const fields: PayUFields = {
    key: config.key,
    txnid: transactionId,
    amount: REGISTRATION_FEE,
    productinfo: PRODUCT_INFO,
    firstname,
    email,
    phone,
    surl: callbackUrl,
    furl: callbackUrl,
    udf1: decodedToken.uid,
    udf2: "",
    udf3: "",
    udf4: "",
    udf5: "",
    service_provider: "payu_paisa",
  };
  fields.hash = generateRequestHash(fields, config.salt);

  const now = new Date().toISOString();
  await Promise.all([
    db.collection("users").doc(decodedToken.uid).set({
      phone,
      address,
      businessName,
      businessType,
      paymentStatus: "pending",
      updatedAt: now,
    }, { merge: true }),
    db.collection("paymentAttempts").doc(transactionId).create({
      uid: decodedToken.uid,
      amount: REGISTRATION_FEE,
      email,
      productinfo: PRODUCT_INFO,
      status: "pending",
      createdAt: now,
    }),
  ]);

  return { action: config.action, fields };
}

function getStringField(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

export async function handlePayUCallback(request: Request) {
  try {
    const config = getPayUConfig();
    const form = await request.formData();
    const fields = Object.fromEntries(
      Array.from(form.entries()).map(([key, value]) => [key, typeof value === "string" ? value : ""]),
    ) as PayUFields;

    if (!verifyResponseHash(fields, config.salt) || fields.key !== config.key) {
      return new Response("Invalid PayU response signature", { status: 400 });
    }

    const transactionId = safeField(fields.txnid, "transaction ID", 50);
    const { db } = getAdminServices();
    const attemptRef = db.collection("paymentAttempts").doc(transactionId);
    const attemptSnapshot = await attemptRef.get();
    if (!attemptSnapshot.exists) {
      return new Response("Unknown payment transaction", { status: 400 });
    }

    const attempt = attemptSnapshot.data()!;
    if (
      fields.udf1 !== attempt.uid ||
      fields.amount !== attempt.amount ||
      fields.email.toLowerCase() !== String(attempt.email).toLowerCase() ||
      fields.productinfo !== attempt.productinfo
    ) {
      return new Response("PayU response does not match the payment request", { status: 400 });
    }

    const isSuccess = fields.status.toLowerCase() === "success";
    if (attempt.status === "pending") {
      const now = new Date().toISOString();
      const batch = db.batch();
      batch.update(attemptRef, {
        status: isSuccess ? "success" : "failed",
        payuPaymentId: fields.mihpayid || null,
        updatedAt: now,
      });
      batch.set(db.collection("users").doc(attempt.uid), {
        paymentStatus: isSuccess ? "verified" : "failed",
        paymentProvider: "payu",
        paymentId: fields.mihpayid || null,
        orderId: transactionId,
        ...(isSuccess ? { paidAt: now } : {}),
        updatedAt: now,
      }, { merge: true });
      await batch.commit();
    } else if (attempt.status !== "success" || !isSuccess) {
      return new Response("Payment transaction has already been processed", { status: 409 });
    }

    const baseUrl = process.env.APP_BASE_URL || new URL(request.url).origin;
    const destination = new URL(isSuccess ? "/dashboard" : "/payment?payment=failed", baseUrl);
    return Response.redirect(destination, 303);
  } catch (error) {
    console.error("PayU callback processing failed:", error);
    return new Response("Unable to verify PayU payment", { status: 400 });
  }
}
