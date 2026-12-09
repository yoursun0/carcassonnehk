import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { Copy, Lang } from "@/lib/content";

export type CopyBundle = Record<Lang, Copy>;

export type SiteState = {
  body: CopyBundle | null;
  ownerEmail: string | null;
};

function asBundle(value: unknown): CopyBundle | null {
  if (!value || typeof value !== "object") return null;
  const row = value as { zh?: Copy; en?: Copy };
  if (!row.zh || !row.en) return null;
  return { zh: row.zh, en: row.en };
}

export const getSiteCopy = createServerFn({ method: "GET" }).handler(async (): Promise<SiteState> => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<{ body: unknown; owner_email: string | null }>`
    select body, owner_email from site_copy where id = 'live'
  `;
  const row = rows[0];
  if (!row) return { body: null, ownerEmail: null };
  const raw = typeof row.body === "string" ? JSON.parse(row.body) : row.body;
  return { body: asBundle(raw), ownerEmail: row.owner_email };
});

export const saveSiteCopy = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { body: CopyBundle }) => {
    if (!input?.body?.zh || !input?.body?.en) throw new Error("bad copy");
    return input;
  })
  .handler(async ({ data, context }): Promise<{ ok: true } | { ok: false; reason: "locked"; ownerEmail: string | null }> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const users = await sql<{ email: string | null }>`
      select email from "user" where id = ${context.userId}
    `;
    const email = users[0]?.email ?? null;
    const existing = await sql<{ owner_user_id: string | null; owner_email: string | null }>`
      select owner_user_id, owner_email from site_copy where id = 'live'
    `;
    const owner = existing[0];
    const locked =
      Boolean(owner?.owner_user_id) &&
      owner?.owner_user_id !== context.userId &&
      !(owner?.owner_email && email && owner.owner_email === email);
    if (locked) return { ok: false, reason: "locked", ownerEmail: owner?.owner_email ?? null };

    const payload = JSON.stringify(data.body);
    await sql`
      insert into site_copy (id, body, owner_user_id, owner_email, updated_at)
      values ('live', ${payload}::jsonb, ${context.userId}, ${email}, now())
      on conflict (id) do update set
        body = excluded.body,
        owner_user_id = coalesce(site_copy.owner_user_id, excluded.owner_user_id),
        owner_email = coalesce(site_copy.owner_email, excluded.owner_email),
        updated_at = now()
    `;
    return { ok: true };
  });
