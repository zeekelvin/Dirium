# Database Migrations

Supabase/Postgres-compatible schema for Dirium P1 (rentals, parts, load board).

Files:
- `migrations/0001_init.sql` – base enums, core tables, and indexes.

Apply locally (Supabase CLI or psql):
```bash
psql "$SUPABASE_DB_URL" -f packages/db/migrations/0001_init.sql
# or supabase db push --file packages/db/migrations/0001_init.sql
```

Next steps:
- Enable RLS per table and add role-aware policies (buyer/seller/carrier/admin).
- Add constraints for monetary fields (non-negative), and check constraints on status columns.
- Add CDC/outbox for search indexing and notifications.
