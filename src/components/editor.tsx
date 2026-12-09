import { useMemo, useState } from "react";
import { authClient, signIn } from "@/lib/auth/client";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import type { Copy, Lang } from "@/lib/content";
import { saveSiteCopy, type CopyBundle } from "@/lib/site-store";

type Flat = { path: string; value: string };

function flatten(value: unknown, prefix: string, out: Flat[] = []): Flat[] {
  if (typeof value === "string") {
    out.push({ path: prefix, value });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => flatten(item, `${prefix}.${i}`, out));
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}

function setPath(source: Copy, path: string, next: string): Copy {
  const clone = structuredClone(source);
  const parts = path.split(".");
  let cursor: unknown = clone;
  for (let i = 0; i < parts.length - 1; i++) {
    cursor = (cursor as Record<string, unknown>)[parts[i]];
  }
  (cursor as Record<string, unknown>)[parts[parts.length - 1]] = next;
  return clone;
}

export function Editor({
  open,
  onClose,
  lang,
  bundle,
  setBundle,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  bundle: CopyBundle;
  setBundle: (next: CopyBundle) => void;
}) {
  const { user, isPending } = useCurrentUserState();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "locked">("idle");
  const [lockedEmail, setLockedEmail] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const fields = useMemo(() => flatten(bundle[lang], ""), [bundle, lang]);
  const shown = fields.filter((field) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return field.path.toLowerCase().includes(q) || field.value.toLowerCase().includes(q);
  });

  if (!open) return null;

  async function withPassword(create: boolean) {
    setAuthError("");
    const result = create
      ? await authClient.signUp.email({ email, password, name: "Editor", callbackURL: "/" })
      : await authClient.signIn.email({ email, password, callbackURL: "/" });
    if (result.error) setAuthError(result.error.message ?? "Could not sign in");
  }

  async function save() {
    setStatus("saving");
    try {
      const result = await saveSiteCopy({ data: { body: bundle } });
      if (!result.ok) {
        setLockedEmail(result.ownerEmail);
        setStatus("locked");
        return;
      }
      setStatus("saved");
    } catch {
      setStatus("idle");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-night/70">
      <button type="button" className="absolute inset-0" aria-label="Close editor" onClick={onClose} />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-foam text-night">
        <header className="flex items-center justify-between gap-3 border-b border-night/10 px-4 py-3">
          <p className="font-display text-2xl">{lang === "zh" ? "改字" : "Edit"}</p>
          <button type="button" className="press h-10 px-3 text-sm" onClick={onClose}>
            {lang === "zh" ? "關閉" : "Close"}
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {isPending ? <p className="text-sm">…</p> : null}
          {!isPending && !user ? (
            <div>
              <p className="text-sm leading-relaxed">
                {lang === "zh"
                  ? "用 Google，或自訂電郵同密碼。第一個成功儲存的帳號會成為唯一編輯者。"
                  : "Google, or an email and password you choose. The first account to save becomes the only editor."}
              </p>
              <button
                type="button"
                className="press mt-6 h-12 w-full bg-night text-foam"
                onClick={() => signIn("grok-google", { callbackURL: "/" })}
              >
                {lang === "zh" ? "用 Google 繼續" : "Continue with Google"}
              </button>
              <form
                className="mt-6 space-y-2"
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
                  className="h-11 w-full border border-night/20 bg-white px-3 text-sm"
                />
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Password"
                  className="h-11 w-full border border-night/20 bg-white px-3 text-sm"
                />
                {authError ? <p className="text-sm">{authError}</p> : null}
                <button type="submit" className="press h-11 w-full border border-night">
                  {lang === "zh" ? "用電郵登入" : "Sign in with email"}
                </button>
                <button type="button" className="press h-11 w-full text-sm text-night/60" onClick={() => void withPassword(true)}>
                  {lang === "zh" ? "建立這個編輯帳號" : "Create this editor account"}
                </button>
              </form>
            </div>
          ) : null}
          {user ? (
            <div>
              <UserButton />
              <p className="mt-3 text-xs text-night/60">
                {lang === "zh"
                  ? "只改目前語言。儲存後所有訪客都會見到。"
                  : "Edits the language you are viewing. Save publishes it to everyone."}
              </p>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={lang === "zh" ? "搜尋字句" : "Find a line"}
                className="mt-4 h-11 w-full border border-night/20 bg-white px-3 text-sm"
              />
              <ul className="mt-4 space-y-4">
                {shown.map((field) => (
                  <li key={field.path}>
                    <label className="block text-xs text-night/50" htmlFor={field.path}>
                      {field.path}
                    </label>
                    <textarea
                      id={field.path}
                      value={field.value}
                      rows={Math.min(6, Math.max(2, Math.ceil(field.value.length / 42)))}
                      onChange={(event) =>
                        setBundle({ ...bundle, [lang]: setPath(bundle[lang], field.path, event.target.value) })
                      }
                      className="mt-1 w-full border border-night/15 bg-white px-2 py-2 text-sm leading-relaxed"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        {user ? (
          <footer className="border-t border-night/10 px-4 py-3">
            {status === "locked" ? (
              <p className="mb-2 text-sm">
                {lang === "zh" ? "這個站已鎖定給 " : "Locked to "}
                {lockedEmail ?? "another account"}
              </p>
            ) : null}
            <button type="button" className="press h-12 w-full bg-signal text-night" onClick={() => void save()} disabled={status === "saving"}>
              {status === "saving" ? "…" : status === "saved" ? (lang === "zh" ? "已儲存" : "Saved") : lang === "zh" ? "儲存" : "Save"}
            </button>
          </footer>
        ) : null}
      </aside>
    </div>
  );
}
