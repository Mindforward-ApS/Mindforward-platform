import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { inviteCapacity, type InviteCapacity } from "@/lib/team-invite";
import { listActiveMemberContacts, listOpenInvitations } from "@/server/admin/queries";
import { seatLimitOf } from "./seats";

// Indstillinger › Teams & organisationer for OWNER/ADMIN of a BUSINESS org: licence usage, open invitations and the
// member list. Scoped by organizationId; the caller has already checked the role.

export interface TeamInviteView {
  capacity: InviteCapacity;
  invitations: { id: string; email: string; role: "OWNER" | "ADMIN" | "LEARNER"; sentAt: string }[];
  members: { id: string; name: string; email: string; role: "OWNER" | "ADMIN" | "LEARNER" }[];
}

export async function teamInviteView(db: PrismaClient, organizationId: string, now = new Date()): Promise<TeamInviteView> {
  const [plan, invitations, members] = await Promise.all([
    seatLimitOf(db, organizationId, now),
    listOpenInvitations(db, organizationId, now),
    listActiveMemberContacts(db, organizationId),
  ]);
  return {
    capacity: inviteCapacity({ members: members.length, pending: invitations.length, limit: plan.limit, readOnly: plan.readOnly }),
    invitations: invitations.map((i) => ({ id: i.id, email: i.email, role: i.role ?? "LEARNER", sentAt: i.createdAt.toISOString() })),
    members: members.map((m) => ({ id: m.id, name: m.user.name?.trim() || m.user.email, email: m.user.email, role: m.role })),
  };
}
