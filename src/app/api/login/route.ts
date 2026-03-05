import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // 验证输入
    if (!email || !password) {
      return NextResponse.json(
        { error: '请填写邮箱和密码' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: '服务器配置错误' },
        { status: 500 }
      );
    }

    const client = createClient(supabaseUrl, supabaseAnonKey);

    // 使用邮箱和密码登录
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('登录失败:', error.message);
      return NextResponse.json(
        { error: error.message === 'Invalid login credentials' ? '邮箱或密码错误' : error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '登录成功！',
      user: {
        id: data.user.id,
        email: data.user.email,
        username: data.user.user_metadata?.username
      },
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token
      }
    });

  } catch (error) {
    console.error('登录错误:', error);
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    return NextResponse.json(
      { error: '服务器错误: ' + errorMessage },
      { status: 500 }
    );
  }
}

