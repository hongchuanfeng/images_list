import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    const { currentPassword, newPassword } = await request.json();

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: '新密码长度至少为6位' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { error: '服务器配置错误' },
        { status: 500 }
      );
    }

    // 从请求头获取用户邮箱（前端传递）
    const userEmail = request.headers.get('x-user-email');

    if (!userEmail) {
      return NextResponse.json(
        { error: '用户未登录' },
        { status: 401 }
      );
    }

    const adminClient = createClient(supabaseUrl, serviceKey);

    // 先验证当前密码（通过登录验证）
    const { error: signInError } = await adminClient.auth.signInWithPassword({
      email: userEmail,
      password: currentPassword
    });

    if (signInError) {
      return NextResponse.json(
        { error: '当前密码错误' },
        { status: 400 }
      );
    }

    // 获取当前用户
    const { data: { user }, error: getUserError } = await adminClient.auth.getUser();

    if (getUserError || !user) {
      return NextResponse.json(
        { error: '无法获取用户信息' },
        { status: 400 }
      );
    }

    // 更新密码 (使用类型断言绕过 TypeScript 类型检查)
    const { error: updateError } = await (adminClient.auth.admin as any).updateUser(
      user.id,
      { password: newPassword }
    );

    if (updateError) {
      console.error('更新密码失败:', updateError);
      return NextResponse.json(
        { error: updateError.message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '密码修改成功！'
    });

  } catch (error) {
    console.error('修改密码错误:', error);
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    return NextResponse.json(
      { error: '服务器错误: ' + errorMessage },
      { status: 500 }
    );
  }
}

