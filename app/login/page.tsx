import Link from "next/link";

import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <main className="container grid min-h-screen place-items-center py-24">
      <div className="w-full space-y-4">
        <AuthForm mode="login" />
        <p className="text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link className="font-semibold text-primary" href="/register">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
