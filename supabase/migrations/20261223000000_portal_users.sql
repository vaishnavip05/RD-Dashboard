-- ══════════════════════════════════════════════════════════════════════════
-- SRM R&D PORTAL — EMAIL-BASED AUTHENTICATION TABLES
-- Creates portal_users and portal_user_roles without altering existing tables
-- ══════════════════════════════════════════════════════════════════════════

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Master User Identity Table (1 row per unique person)
CREATE TABLE IF NOT EXISTS public.portal_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_user_id UUID UNIQUE,                        -- links to auth.users(id) when Supabase Auth is enabled
    user_code TEXT UNIQUE,                           -- e.g. 'U001', 'U002' from RD_user_directory.xlsx
    full_name TEXT NOT NULL,
    email TEXT UNIQUE,                               -- nullable for Full-Time scholars without email yet
    employee_id TEXT,                                -- for faculty / HOD / Dean / Coordinator
    register_number TEXT UNIQUE,                     -- for scholars
    institution_group TEXT NOT NULL,                 -- 'FLABS' | 'E&T' | 'Management' | 'B.Arch' | 'ALL'
    department TEXT,
    supervisor_record_id UUID REFERENCES public.research_supervisors(id) ON DELETE SET NULL,
    scholar_record_id UUID REFERENCES public.research_scholars(id) ON DELETE SET NULL,
    must_change_password BOOLEAN NOT NULL DEFAULT true,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_portal_users_email ON public.portal_users(email);
CREATE INDEX IF NOT EXISTS idx_portal_users_emp_id ON public.portal_users(employee_id);
CREATE INDEX IF NOT EXISTS idx_portal_users_reg_no ON public.portal_users(register_number);
CREATE INDEX IF NOT EXISTS idx_portal_users_group ON public.portal_users(institution_group);

-- 2. Role Assignments Table (supports multiple roles per person, e.g. HOD + Supervisor)
CREATE TABLE IF NOT EXISTS public.portal_user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.portal_users(id) ON DELETE CASCADE,
    role TEXT NOT NULL,                              -- 'chairman' | 'dean' | 'deputy_dean' | 'rd_coordinator' | 'hod' | 'supervisor' | 'scholar'
    institution_group TEXT NOT NULL,
    department TEXT,
    is_primary BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, role, institution_group, department)
);

CREATE INDEX IF NOT EXISTS idx_portal_user_roles_user_id ON public.portal_user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_portal_user_roles_lookup ON public.portal_user_roles(role, institution_group, department);

-- Enable RLS
ALTER TABLE public.portal_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portal_user_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access on portal_users" ON public.portal_users;
CREATE POLICY "Public full access on portal_users"
    ON public.portal_users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read access on portal_user_roles" ON public.portal_user_roles;
CREATE POLICY "Public full access on portal_user_roles"
    ON public.portal_user_roles FOR ALL USING (true) WITH CHECK (true);
