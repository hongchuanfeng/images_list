import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    const { username, email, password } = await request.json();

    // 验证输入
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: '密码长度至少为6位' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      console.error('缺少环境变量:', { supabaseUrl: !!supabaseUrl, serviceKey: !!serviceKey });
      return NextResponse.json(
        { error: '服务器配置错误：缺少环境变量' },
        { status: 500 }
      );
    }

    const adminClient = createClient(supabaseUrl, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    // 创建用户（通过 Auth）
    const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        username
      }
    });

    if (authError) {
      console.error('创建Auth用户失败:', authError);
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      );
    }

    // 尝试在 users 表中创建用户记录（可选）
    // 如果表不存在或出错，仍然返回成功
    try {
      const { error: userError } = await adminClient
        .from('users')
        .insert({
          id: authData.user.id,
          username,
          email,
          created_at: new Date().toISOString()
        });

      if (userError) {
        console.warn('插入users表警告:', userError.message);
        // 不影响注册成功
      }
    } catch (e) {
      console.warn('插入users表异常（可忽略）:', e);
    }

    return NextResponse.json({
      success: true,
      message: '注册成功！'
    });

  } catch (error) {
    console.error('注册错误:', error);
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    return NextResponse.json(
      { error: '服务器错误: ' + errorMessage },
      { status: 500 }
    );
  }
}
