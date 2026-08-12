import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/** Idempotently ensure the admin user + role exist. Called from the login page. */
export const ensureAdminUser = createServerFn({ method: "POST" }).handler(async () => {
  const { ensureAdminUserRecord } = await import("@/lib/cms-auth.server");
  return ensureAdminUserRecord();
});

/** Public — fetch all site content rows */
export const getAllContent = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("site_content").select("key, value");
  if (error) throw new Error(error.message);
  const map: Record<string, unknown> = {};
  for (const row of data ?? []) map[row.key] = row.value;
  return map as Record<string, any>;
});


/** Admin — save a content key */
export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { key: string; value: unknown }) => d)
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("site_content")
      .upsert({ key: data.key, value: data.value as never, updated_by: context.userId, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** Public — submit a lead */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: Record<string, unknown>) => d)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const row = {
      name: String(data.name ?? ""),
      email: String(data.email ?? ""),
      phone: data.phone ? String(data.phone) : null,
      country: data.country ? String(data.country) : null,
      book_title: data.book_title ? String(data.book_title) : null,
      genre: data.genre ? String(data.genre) : null,
      word_count: data.word_count ? String(data.word_count) : null,
      manuscript_status: data.manuscript_status ? String(data.manuscript_status) : null,
      goals: data.goals ? String(data.goals) : null,
      budget: data.budget ? String(data.budget) : null,
      timeline: data.timeline ? String(data.timeline) : null,
      package_interest: data.package_interest ? String(data.package_interest) : null,
      message: data.message ? String(data.message) : null,
      source: (data.source as string) ?? "consultation",
      payload: data as never,
    };
    if (!row.name || !row.email) throw new Error("Name and email are required");
    const { error } = await supabaseAdmin.from("leads").insert(row);
    if (error) throw new Error(error.message);

    // Fire-and-forget email notification to admin recipient
    try {
      const { sendLeadNotification } = await import("@/lib/lead-notify.server");
      await sendLeadNotification(row);
    } catch (e) {
      console.error("[submitLead] notification failed:", e);
    }
    return { ok: true };
  });


/** Admin — list leads */
export const listLeads = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error(error.message);
    return data ?? [];
  });

/** Admin — delete a lead */
export const deleteLead = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { id: string }) => d)
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
