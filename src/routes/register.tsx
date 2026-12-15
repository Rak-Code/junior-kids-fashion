import { createFileRoute } from "@tanstack/react-router";
import { RegisterForm } from "@/components/site/RegisterForm";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full">
        <RegisterForm />
      </div>
    </div>
  );
}
