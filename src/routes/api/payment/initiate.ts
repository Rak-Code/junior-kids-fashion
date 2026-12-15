import { createFileRoute } from "@tanstack/react-router";
import { createPayUPaymentSession } from "@/lib/api/payment.functions";

export const Route = createFileRoute("/api/payment/initiate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = await request.json();
          const session = await createPayUPaymentSession(request, input);
          return Response.json(session);
        } catch (error) {
          console.error("PayU payment initiation failed:", error);
          return Response.json(
            { success: false, message: error instanceof Error ? error.message : "Unable to start payment" },
            { status: 400 },
          );
        }
      },
    },
  },
});