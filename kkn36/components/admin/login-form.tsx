"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <div><label htmlFor="email" className="label">Email</label><input id="email" name="email" type="email" autoComplete="username" required defaultValue={state.values?.email} className="field" /></div>
      <div><label htmlFor="password" className="label">Kata sandi</label><input id="password" name="password" type="password" autoComplete="current-password" required className="field" /></div>
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button disabled={pending} className="btn-primary w-full">{pending ? "Memeriksa…" : "Masuk"}</button>
    </form>
  );
}
