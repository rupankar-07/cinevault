"use client";

import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false
    });
    setPending(false);

    if (result?.error) {
      setError("Use any valid email and a password with at least six characters.");
      return;
    }

    toast({ title: mode === "login" ? "Signed in" : "Account created", description: "Demo auth session active." });
    router.push("/profile");
  }

  return (
    <form className="glass mx-auto max-w-md space-y-4 rounded-lg p-6" onSubmit={onSubmit}>
      <div>
        <h1 className="text-3xl font-black">{mode === "login" ? "Login" : "Register"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Demo credentials provider for NextAuth. Use any valid email.
        </p>
      </div>
      <Input required name="email" placeholder="you@example.com" type="email" />
      <Input required minLength={6} name="password" placeholder="Password" type="password" />
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <Button className="w-full" disabled={pending} type="submit">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {mode === "login" ? "Login" : "Create account"}
      </Button>
    </form>
  );
}
