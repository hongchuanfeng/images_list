-- 创建联系消息表的SQL脚本
-- 表名: contact_messages
-- 字段说明:
-- id: 主键，自增
-- name: 姓名
-- email: 邮箱
-- subject: 主题
-- message: 留言内容
-- created_at: 创建时间
-- user_id: 用户ID(可以为空)

CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user_id BIGINT
);

