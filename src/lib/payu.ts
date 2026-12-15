export interface PayUPaymentSession {
  action: string;
  fields: Record<string, string>;
}

export async function createPayUPayment(
  idToken: string,
  details: {
    phone: string;
    address: string;
    businessName: string;
    businessType: string;
    displayName: string;
  },
): Promise<PayUPaymentSession> {
  const response = await fetch("/api/payment/initiate", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(details),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Unable to start PayU payment");
  }

  return result;
}

export function submitPayUPayment(session: PayUPaymentSession) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = session.action;
  form.acceptCharset = "UTF-8";

  for (const [name, value] of Object.entries(session.fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
}