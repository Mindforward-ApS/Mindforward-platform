"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import type { FormState } from "@/components/admin/action-form";

import { assertBusinessOrg, orgAdminErrorMessage } from "@/server/admin/context";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { db } from "@/server/db";
import { eraseMemberFromOrg } from "@/server/orgs/members";
import { getT } from "@/server/i18n/locale";

const input = z.object({ memberId: z.string().min(1).max(100), confirm: z.string() });

/** GDPR on the customer's instruction: delete one employee's learning data in this org (docs/10 § 1.5). */
export async function eraseEmployeeData(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const ctx = await requireActiveMembership(ADMIN_ROLES);
  await assertBusinessOrg(ctx.membership.organizationId);
  const t = (await getT()).orgAdmin.orgData;
  const parsed = input.safeParse(Object.fromEntries(formData));
  if (!parsed.success || !["SLET", "DELETE"].includes(parsed.data.confirm.trim().toUpperCase())) return { error: t.confirmMismatch };
  try {
    await eraseMemberFromOrg(db(), { organizationId: ctx.membership.organizationId, actorUserId: ctx.user.id }, parsed.data.memberId);
  } catch (err) {
    return { error: orgAdminErrorMessage(err) ?? (await getT()).orgAdmin.errors.generic };
  }
  refresh();
  return { ok: t.deleted };
}
