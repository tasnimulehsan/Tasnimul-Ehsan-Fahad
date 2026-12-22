"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

const initialState = { error: "" };

export default function LoginForm({ error }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="admin-form-card">
      {error && <p className="admin-error">{error}</p>}
      {state.error && <p className="admin-error" role="alert">{state.error}</p>}
      <label className="admin-field">
        Admin email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="admin-field">
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className="admin-button" type="submit" disabled={pending}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
