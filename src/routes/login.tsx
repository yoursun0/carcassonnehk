import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const google = GROK_PROVIDERS.find((p) => p.idp === "google");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function withPassword(create: boolean) {
    setError("");
    const result = create
      ? await authClient.signUp.email({ email, password, name: "Editor", callbackURL: "/" })
      : await authClient.signIn.email({ email, password, callbackURL: "/" });
    if (result.error) setError(result.error.message ?? "Could not sign in");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-night px-6 text-foam">
      <div className="w-full max-w-sm">
        <p className="font-display text-4xl">編輯網站</p>
        <p className="mt-3 text-sm leading-relaxed text-steel">
          Google, or an email and password you choose here. The first account to save becomes the only editor.
        </p>
        {authEnabled && google ? (
          <button
            type="button"
            onClick={() => signIn(google.providerId, { callbackURL: "/" })}
            className="press mt-8 h-12 w-full bg-signal text-night"
          >
            用 Google 繼續
          </button>
        ) : (
          <p className="mt-6 text-sm text-steel">Sign-in is disabled.</p>
        )}
        <form
          className="mt-8 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            void withPassword(false);
          }}
        >
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            className="h-12 w-full border border-white/15 bg-deep px-3 text-sm"
          />
          <input
            type="password"
            required
            minLength={8}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="h-12 w-full border border-white/15 bg-deep px-3 text-sm"
          />
          {error ? <p className="text-sm text-signal">{error}</p> : null}
          <button type="submit" className="press h-12 w-full border border-white/20">
            Sign in
          </button>
          <button type="button" className="press h-12 w-full text-sm text-steel" onClick={() => void withPassword(true)}>
            Create this editor account
          </button>
        </form>
      </div>
    </main>
  );
}
