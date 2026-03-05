import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
      );
    }

    const { image_id } = await request.json();

    if (!image_id) {
      return NextResponse.json(
        { error: '缺少图片ID' },
        { status: 400 }
      );
    }

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        { error: '服务器配置错误' },
        { status: 500 }
      );
    }

    const client = createClient(supabaseUrl, supabaseServiceKey);

    // 验证 token 并获取用户信息
    const { data: { user }, error: userError } = await client.auth.getUser(token);

    if (userError || !user) {
      return NextResponse.json(
        { error: '无效的令牌' },
        { status: 401 }
      );
    }

    // 检查图片是否存在
    const { data: image, error: imageError } = await client
      .from('images')
      .select('id')
      .eq('id', image_id)
      .single();

    if (imageError || !image) {
      return NextResponse.json(
        { error: '图片不存在' },
        { status: 404 }
      );
    }

    // 添加收藏
    const { error: insertError } = await client
      .from('favorites')
      .insert({
        user_id: user.id,
        image_id: image_id
      });

    if (insertError) {
      if (insertError.code === '23505') {
        // 唯一约束冲突，表示已经收藏过
        return NextResponse.json(
          { error: '已经收藏过此图片' },
          { status: 400 }
        );
      }
      console.error('添加收藏失败:', insertError);
      return NextResponse.json(
        { error: '添加收藏失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '收藏成功！'
    });

  } catch (error) {
    console.error('添加收藏错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
      );
    }

    const { image_id } = await request.json();

    if (!image_id) {
      return NextResponse.json(
        { error: '缺少图片ID' },
        { status: 400 }
      );
    }

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        { error: '服务器配置错误' },
        { status: 500 }
      );
    }

    const client = createClient(supabaseUrl, supabaseServiceKey);

    // 验证 token 并获取用户信息
    const { data: { user }, error: userError } = await client.auth.getUser(token);

    if (userError || !user) {
      return NextResponse.json(
        { error: '无效的令牌' },
        { status: 401 }
      );
    }

    // 删除收藏
    const { error: deleteError } = await client
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('image_id', image_id);

    if (deleteError) {
      console.error('取消收藏失败:', deleteError);
      return NextResponse.json(
        { error: '取消收藏失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '取消收藏成功！'
    });

  } catch (error) {
    console.error('取消收藏错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

