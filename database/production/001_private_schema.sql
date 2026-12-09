-- Proposed PostgreSQL schema; not applied to any database.
BEGIN;
CREATE SCHEMA gsi_private;
REVOKE ALL ON SCHEMA gsi_private FROM PUBLIC;
CREATE TABLE gsi_private.organizations(id uuid PRIMARY KEY, name text NOT NULL);
CREATE TABLE gsi_private.accounts(id uuid PRIMARY KEY, org_id uuid NOT NULL REFERENCES gsi_private.organizations, issuer text NOT NULL, subject text NOT NULL, role text NOT NULL CHECK(role IN ('ADMIN','ANALYST','CLIENT')), active boolean NOT NULL DEFAULT false, membership text NOT NULL DEFAULT 'PENDING' CHECK(membership IN ('PENDING','ACTIVE','REVOKED','EXPIRED')), expires_at timestamptz, UNIQUE(issuer,subject), UNIQUE(id,org_id));
CREATE TABLE gsi_private.sessions(hash text PRIMARY KEY CHECK(hash ~ '^[a-f0-9]{64}$'), account_id uuid NOT NULL REFERENCES gsi_private.accounts, expires_at timestamptz NOT NULL, revoked boolean NOT NULL DEFAULT false);
CREATE TABLE gsi_private.assessments(id uuid PRIMARY KEY, org_id uuid NOT NULL REFERENCES gsi_private.organizations, created_by uuid NOT NULL, thesis text NOT NULL CHECK(length(thesis) BETWEEN 1 AND 4000), created_at timestamptz NOT NULL, status text NOT NULL CHECK(status IN ('PRIVATE_PENDING_REVIEW','REVIEWED','ARCHIVED')), FOREIGN KEY(created_by,org_id) REFERENCES gsi_private.accounts(id,org_id));
CREATE TABLE gsi_private.approved_intelligence(id uuid PRIMARY KEY, org_id uuid NOT NULL REFERENCES gsi_private.organizations, title text NOT NULL, approved_summary text NOT NULL, as_of date NOT NULL, release text NOT NULL DEFAULT 'NOT_APPROVED' CHECK(release IN ('NOT_APPROVED','APPROVED','REVOKED')), internal boolean NOT NULL DEFAULT true);
CREATE TABLE gsi_private.audit_events(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, at timestamptz NOT NULL, actor_id uuid, org_id uuid, action text NOT NULL, allowed boolean NOT NULL, resource_id uuid);
REVOKE ALL ON ALL TABLES IN SCHEMA gsi_private FROM PUBLIC;
COMMIT;
