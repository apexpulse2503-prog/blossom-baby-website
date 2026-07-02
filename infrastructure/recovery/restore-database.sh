#!/bin/sh
set -eu
: "${DATABASE_URL:?DATABASE_URL is required}"
backup="${1:?Path to a pg_dump custom archive is required}"
test -f "$backup.sha256" && sha256sum -c "$backup.sha256"
pg_restore --clean --if-exists --no-owner --no-acl --dbname="$DATABASE_URL" "$backup"
