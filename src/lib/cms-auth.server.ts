const ADMIN_EMAIL = "admin@admin.com";
const ADMIN_PASSWORD = "FcvwoG82w0qtmE0N";

export async function ensureAdminUserRecord() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data: list, error: listError } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
  if (listError) throw new Error(listError.message);

  let user = list?.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL);

  if (!user) {
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    });
    if (error && !`${error.message}`.toLowerCase().includes("already")) {
      throw new Error(error.message);
    }
    user = data?.user ?? undefined;
  }

  if (!user) {
    const { data: retryList, error: retryError } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
    if (retryError) throw new Error(retryError.message);
    user = retryList?.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL);
  }

  if (!user) throw new Error("Admin user could not be created");

  const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
    email_confirm: true,
    password: ADMIN_PASSWORD,
  });
  if (updateError) throw new Error(updateError.message);

  const { error: roleError } = await supabaseAdmin
    .from("user_roles")
    .upsert({ user_id: user.id, role: "admin" }, { onConflict: "user_id,role" });
  if (roleError) throw new Error(roleError.message);

  return { ok: true as const };
}