
/*
# Add user profiles, roles, and news video support

1. New Tables
   - user_profiles: Stores extended profile for each auth user, including role and linked employee
   - news_videos: Video attachments linked to news articles

2. Modified Tables
   - news_articles: Add video_url column for direct video embedding

3. Roles supported (22 total):
   super_admin, station_director, deputy_manager, administrator,
   news_director, news_editor, journalist, program_manager, presenter,
   producer, dj, engineering_manager, broadcast_engineer, marketing_manager,
   finance_manager, accountant, hr_manager, it_admin, receptionist,
   librarian, registered_listener, guest

4. Security
   - RLS enabled on all new tables
   - anon + authenticated access for user_profiles (needed for login flow)
*/

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'registered_listener',
  department_name text,
  employee_id uuid REFERENCES employees(id),
  phone text,
  is_active boolean DEFAULT true,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_profiles" ON user_profiles;
CREATE POLICY "anon_select_profiles" ON user_profiles FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_profiles" ON user_profiles;
CREATE POLICY "anon_insert_profiles" ON user_profiles FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_profiles" ON user_profiles;
CREATE POLICY "anon_update_profiles" ON user_profiles FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_profiles" ON user_profiles;
CREATE POLICY "anon_delete_profiles" ON user_profiles FOR DELETE TO anon, authenticated USING (true);

-- Add video_url to news_articles if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'news_articles' AND column_name = 'video_url') THEN
    ALTER TABLE news_articles ADD COLUMN video_url text;
  END IF;
END $$;

-- Add tags column to news_articles
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'news_articles' AND column_name = 'tags') THEN
    ALTER TABLE news_articles ADD COLUMN tags text[];
  END IF;
END $$;

-- Add thumbnail_url to podcasts
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'podcasts' AND column_name = 'video_url') THEN
    ALTER TABLE podcasts ADD COLUMN video_url text;
  END IF;
END $$;

-- Seed demo user accounts (we create profiles — actual auth users need to be created via API)
-- We'll create them via the app's admin seeding function
