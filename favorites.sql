-- 创建收藏表的SQL脚本
-- 表名: favorites
-- 字段说明:
-- id: 主键，自增
-- user_id: 用户ID（关联supabase auth.users表）
-- image_id: 图片ID（关联images表）
-- created_at: 收藏时间

CREATE TABLE IF NOT EXISTS favorites (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    image_id BIGINT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, image_id) -- 同一用户不能重复收藏同一图片
);

-- 创建索引提高查询性能
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_image_id ON favorites(image_id);

-- 添加外键约束，关联images表
ALTER TABLE favorites 
ADD CONSTRAINT favorites_image_id_foreign 
FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE CASCADE;

