import { requireUser } from "@/server/auth/authz";
import { AuthzError } from "@/server/auth/authz-core";
import { db } from "@/server/db";
import { decodePhoto } from "@/server/account/photo";

// GET /api/avatar/<userId>?v=<version>: an uploaded profile photo (stored as a data URL on User.image). Only the person
// themself and people who share an organization with them can see it. Versioned URL → cached for a year.
export async function GET(_req: Request, ctx: RouteContext<"/api/avatar/[id]">) {
  let me: string;
  try {
    me = (await requireUser()).user.id;
  } catch (err) {
    if (err instanceof AuthzError) return new Response(null, { status: 401 });
    throw err;
  }
  const { id } = await ctx.params;
  if (id !== me) {
    const shared = await db().membership.count({
      where: { userId: id, deactivatedAt: null, organization: { members: { some: { userId: me, deactivatedAt: null } } } },
    });
    if (shared === 0) return new Response(null, { status: 404 });
  }
  const user = await db().user.findUnique({ where: { id }, select: { image: true } });
  const photo = user?.image ? decodePhoto(user.image) : null;
  if (!photo) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(photo.bytes), {
    headers: { "content-type": photo.type, "cache-control": "private, max-age=31536000, immutable", "x-content-type-options": "nosniff" },
  });
}
