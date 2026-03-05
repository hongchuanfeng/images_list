-- 创建 users 表
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 启用 RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 创建策略：允许所有人查看用户信息（可选）
CREATE POLICY "Enable read access for all users" ON public.users
  FOR SELECT USING (true);

-- 创建策略：允许用户插入自己的记录
CREATE POLICY "Enable insert for authenticated users" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- 创建策略：允许用户更新自己的记录
CREATE POLICY "Enable update for authenticated users" ON public.users
  FOR UPDATE USING (auth.uid() = id);

