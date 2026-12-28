"use client";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, busy] = useActionState(login, {});
  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-semibold text-navy">Password
        <input type="password" name="password" required autoComplete="current-password" className="input mt-1.5" />
      </label>
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
