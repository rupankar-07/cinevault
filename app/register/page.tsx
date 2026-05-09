import Link from "next/link";

import { AuthForm } from "@/components/auth-form";

export default function RegisterPage() {
  return (
    <main className="container grid min-h-screen place-items-center py-24">
      <div className="w-full space-y-4">
        <AuthForm mode="register" />
        <p className="text-center text-sm text-muted-foreground">
          Already registered?{" "}
          <Link className="font-semibold text-primary" href="/login">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
