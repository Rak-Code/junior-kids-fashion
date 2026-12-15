import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "@/components/site/LoginForm";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full">
        <LoginForm />
      </div>
    </div>
  );
}
