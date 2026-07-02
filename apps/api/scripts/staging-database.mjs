import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

const action = process.argv[2];
const databaseUrl = process.env.STAGING_DATABASE_URL;
if (!databaseUrl) throw new Error('STAGING_DATABASE_URL is required; this script never falls back to DATABASE_URL.');
if (!/^postgres(ql)?:\/\//.test(databaseUrl)) throw new Error('STAGING_DATABASE_URL must be a PostgreSQL URL.');
const env = { ...process.env, NODE_ENV: 'staging', DATABASE_URL: databaseUrl };
const run = (command, args) => execFileSync(command, args, { cwd: resolve('.'), env, stdio: 'inherit' });

if (action === 'migrate') run('npx', ['prisma', 'migrate', 'deploy']);
else if (action === 'seed') run('npm', ['run', 'prisma:seed']);
else if (action === 'verify') {
  run('npx', ['prisma', 'validate']);
  run('npx', ['prisma', 'migrate', 'status']);
} else if (action === 'backup') {
  run('sh', [resolve('../../infrastructure/recovery/backup-database.sh')]);
} else if (action === 'restore') {
  if (process.env.STAGING_RESTORE_CONFIRM !== 'RESTORE_STAGING') throw new Error('Set STAGING_RESTORE_CONFIRM=RESTORE_STAGING after selecting an isolated staging database.');
  if (!process.env.STAGING_RESTORE_FILE) throw new Error('STAGING_RESTORE_FILE is required.');
  run('sh', [resolve('../../infrastructure/recovery/restore-database.sh'), process.env.STAGING_RESTORE_FILE]);
} else throw new Error('Use migrate, seed, verify, backup, or restore.');
