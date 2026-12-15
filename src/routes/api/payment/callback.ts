import { createFileRoute } from "@tanstack/react-router";
import { handlePayUCallback } from "@/lib/api/payment.functions";

export const Route = createFileRoute("/api/payment/callback")({
  server: {
    handlers: {
      POST: async ({ request }) => handlePayUCallback(request),
    },
  },
});