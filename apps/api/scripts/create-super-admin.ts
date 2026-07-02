import { PrismaClient, UserStatus } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  if (process.env.CONFIRM_SUPER_ADMIN_BOOTSTRAP !== 'CREATE') throw new Error('Set CONFIRM_SUPER_ADMIN_BOOTSTRAP=CREATE to confirm this privileged operation.');
  const email = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPER_ADMIN_PASSWORD;
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) throw new Error('SUPER_ADMIN_EMAIL must be a valid address.');
  if (!password || password.length < 16) throw new Error('SUPER_ADMIN_PASSWORD must contain at least 16 characters.');
  const role = await prisma.role.findUnique({ where: { key: 'super-administrator' } });
  if (!role) throw new Error('Run the permission seed before creating the first administrator.');
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error('A user with SUPER_ADMIN_EMAIL already exists; use the audited role-management workflow.');
  const passwordHash = await hash(password, Number(process.env.PASSWORD_BCRYPT_ROUNDS ?? 13));
  const user = await prisma.$transaction(async (tx) => {
    const created = await tx.user.create({ data: {
      email, passwordHash, status: UserStatus.ACTIVE, emailVerifiedAt: new Date(),
      profile: { create: { displayName: 'Super Administrator' } },
      settings: { create: { language: 'en', locale: 'en', systemNotifications: true } },
      preferences: { create: { language: 'en' } }, security: { create: {} },
      identities: { create: { provider: 'EMAIL', providerSubject: email, verifiedAt: new Date() } },
      roles: { create: { roleId: role.id } },
    }});
    await tx.auditLog.create({ data: { actorId: created.id, event: 'identity.super_admin_bootstrapped', resource: 'user', resourceId: created.id, metadata: { source: 'create-super-admin-command', permissionVerificationRequired: true } } });
    return created;
  });
  console.log(JSON.stringify({ created: true, userId: user.id, email: user.email, next: ['Sign in through /admin', 'Verify permissions', 'Configure MFA policy', 'Rotate bootstrap password'] }));
}

main().finally(() => prisma.$disconnect());
