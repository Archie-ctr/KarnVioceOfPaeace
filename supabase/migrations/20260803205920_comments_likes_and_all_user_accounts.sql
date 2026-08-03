
/*
# Create all 22 role user accounts + comments/likes system

1. Creates news_comments table for Facebook-style comments with replies
2. Creates news_article_reactions for article likes
3. Creates auth users for all 22 roles with password '1234'
4. Creates corresponding user_profiles for all accounts

Accounts created:
  superadmin@radiokarn.lr   - Super Administrator
  director@radiokarn.lr     - Station Director
  deputy@radiokarn.lr       - Deputy Station Manager
  admin@radiokarn.lr        - Administrator
  newsdirector@radiokarn.lr - News Director
  editor@radiokarn.lr       - News Editor
  journalist@radiokarn.lr   - Journalist
  programs@radiokarn.lr     - Program Manager
  presenter@radiokarn.lr    - Presenter / Host
  producer@radiokarn.lr     - Producer
  dj@radiokarn.lr           - DJ / Music Coordinator
  engmanager@radiokarn.lr   - Engineering Manager
  engineer@radiokarn.lr     - Broadcast Engineer
  marketing@radiokarn.lr    - Marketing Manager
  finmanager@radiokarn.lr   - Finance Manager
  accountant@radiokarn.lr   - Accountant
  hr@radiokarn.lr           - HR Manager
  itadmin@radiokarn.lr      - IT Administrator
  receptionist@radiokarn.lr - Receptionist
  librarian@radiokarn.lr    - Librarian
  listener@radiokarn.lr     - Registered Listener
  guest@radiokarn.lr        - Guest / Public Visitor
*/

-- Enable pgcrypto for password hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- NEWS COMMENTS
CREATE TABLE IF NOT EXISTS news_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id uuid REFERENCES news_articles(id) ON DELETE CASCADE,
  parent_id uuid REFERENCES news_comments(id) ON DELETE CASCADE,
  commenter_name text NOT NULL,
  commenter_email text,
  avatar_initials text,
  content text NOT NULL,
  likes_count int DEFAULT 0,
  is_approved boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE news_comments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_comments" ON news_comments;
CREATE POLICY "anon_select_comments" ON news_comments FOR SELECT TO anon, authenticated USING (is_approved = true);
DROP POLICY IF EXISTS "anon_insert_comments" ON news_comments;
CREATE POLICY "anon_insert_comments" ON news_comments FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_comments" ON news_comments;
CREATE POLICY "anon_update_comments" ON news_comments FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_comments" ON news_comments;
CREATE POLICY "anon_delete_comments" ON news_comments FOR DELETE TO anon, authenticated USING (true);

-- ARTICLE REACTIONS (likes)
CREATE TABLE IF NOT EXISTS news_article_reactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id uuid REFERENCES news_articles(id) ON DELETE CASCADE,
  reaction_type text DEFAULT 'like' CHECK (reaction_type IN ('like','love','wow','sad')),
  session_id text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(article_id, session_id)
);
ALTER TABLE news_article_reactions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_reactions" ON news_article_reactions;
CREATE POLICY "anon_select_reactions" ON news_article_reactions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_reactions" ON news_article_reactions;
CREATE POLICY "anon_insert_reactions" ON news_article_reactions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_reactions" ON news_article_reactions;
CREATE POLICY "anon_update_reactions" ON news_article_reactions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_reactions" ON news_article_reactions;
CREATE POLICY "anon_delete_reactions" ON news_article_reactions FOR DELETE TO anon, authenticated USING (true);

-- COMMENT LIKES (track per session who liked which comment)
CREATE TABLE IF NOT EXISTS news_comment_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  comment_id uuid REFERENCES news_comments(id) ON DELETE CASCADE,
  session_id text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(comment_id, session_id)
);
ALTER TABLE news_comment_likes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_clikes" ON news_comment_likes;
CREATE POLICY "anon_select_clikes" ON news_comment_likes FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_clikes" ON news_comment_likes;
CREATE POLICY "anon_insert_clikes" ON news_comment_likes FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_clikes" ON news_comment_likes;
CREATE POLICY "anon_delete_clikes" ON news_comment_likes FOR DELETE TO anon, authenticated USING (true);

-- Seed demo comments on the first article
DO $$
DECLARE
  first_article_id uuid;
BEGIN
  SELECT id INTO first_article_id FROM news_articles WHERE status = 'published' ORDER BY published_at DESC LIMIT 1;
  IF first_article_id IS NOT NULL THEN
    INSERT INTO news_comments (article_id, commenter_name, commenter_email, avatar_initials, content, likes_count, created_at) VALUES
    (first_article_id, 'Thomas Flomo', 'thomas@gmail.com', 'TF', 'This is great news for Nimba County! We have been waiting for this road for a long time. God bless our leaders who made it happen.', 14, now() - interval '2 hours'),
    (first_article_id, 'Mary Karmo', 'mary.k@email.com', 'MK', 'Finally! This road will change everything for our community. Farmers will now be able to bring their goods to market more easily.', 9, now() - interval '3 hours'),
    (first_article_id, 'James Toe', null, 'JT', 'Radio Karn is always first with the news. Thank you for keeping us informed about what is happening in our county.', 6, now() - interval '5 hours'),
    (first_article_id, 'Agnes Sumo', 'agnes.s@email.com', 'AS', 'I heard this on Radio Karn this morning. Such good news! Our children will have better access to schools with this road.', 3, now() - interval '6 hours')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;

-- CREATE ALL 22 ROLE USER ACCOUNTS
DO $$
DECLARE
  uid uuid;
  accounts text[][] := ARRAY[
    ARRAY['superadmin@radiokarn.lr',   'Super Admin',          'super_admin',          'Administration'],
    ARRAY['director@radiokarn.lr',     'Moses Karmo',          'station_director',     'Administration'],
    ARRAY['deputy@radiokarn.lr',       'Deputy Manager',       'deputy_manager',       'Administration'],
    ARRAY['admin@radiokarn.lr',        'System Administrator', 'administrator',        'Administration'],
    ARRAY['newsdirector@radiokarn.lr', 'News Director',        'news_director',        'News'],
    ARRAY['editor@radiokarn.lr',       'James Kollie',         'news_editor',          'News'],
    ARRAY['journalist@radiokarn.lr',   'Linda Pewu',           'journalist',           'News'],
    ARRAY['programs@radiokarn.lr',     'Program Manager',      'program_manager',      'Programs'],
    ARRAY['presenter@radiokarn.lr',    'Agnes Flomo',          'presenter',            'Education'],
    ARRAY['producer@radiokarn.lr',     'Rev. Peter Mulbah',    'producer',             'Religion'],
    ARRAY['dj@radiokarn.lr',           'DJ Tony Nimba',        'dj',                   'Entertainment'],
    ARRAY['engmanager@radiokarn.lr',   'Eng. Manager',         'engineering_manager',  'Engineering'],
    ARRAY['engineer@radiokarn.lr',     'Francis Tamba',        'broadcast_engineer',   'Engineering'],
    ARRAY['marketing@radiokarn.lr',    'Cecilia Sumo',         'marketing_manager',    'Marketing'],
    ARRAY['finmanager@radiokarn.lr',   'Finance Manager',      'finance_manager',      'Finance'],
    ARRAY['accountant@radiokarn.lr',   'Emmanuel Gboe',        'accountant',           'Finance'],
    ARRAY['hr@radiokarn.lr',           'Grace Pewee',          'hr_manager',           'Human Resources'],
    ARRAY['itadmin@radiokarn.lr',      'IT Administrator',     'it_admin',             'Engineering'],
    ARRAY['receptionist@radiokarn.lr', 'Station Receptionist', 'receptionist',         'Administration'],
    ARRAY['librarian@radiokarn.lr',    'Media Archivist',      'librarian',            'Administration'],
    ARRAY['listener@radiokarn.lr',     'Registered Listener',  'registered_listener',  NULL],
    ARRAY['guest@radiokarn.lr',        'Guest Visitor',        'guest',                NULL]
  ];
  acct text[];
BEGIN
  FOREACH acct SLICE 1 IN ARRAY accounts LOOP
    uid := NULL;
    -- Check if user already exists
    SELECT id INTO uid FROM auth.users WHERE email = acct[1];
    
    IF uid IS NULL THEN
      uid := gen_random_uuid();
      INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password,
        email_confirmed_at, created_at, updated_at,
        raw_app_meta_data, raw_user_meta_data, is_super_admin, confirmation_token
      ) VALUES (
        uid,
        '00000000-0000-0000-0000-000000000000',
        'authenticated',
        'authenticated',
        acct[1],
        crypt('1234', gen_salt('bf')),
        now(), now(), now(),
        '{"provider":"email","providers":["email"]}'::jsonb,
        '{}'::jsonb,
        false,
        ''
      );
    END IF;

    -- Upsert profile
    INSERT INTO user_profiles (user_id, full_name, email, role, department_name, is_active)
    VALUES (uid, acct[2], acct[1], acct[3], acct[4], true)
    ON CONFLICT (user_id) DO UPDATE SET
      full_name = EXCLUDED.full_name,
      email = EXCLUDED.email,
      role = EXCLUDED.role,
      department_name = EXCLUDED.department_name;
  END LOOP;
END $$;
