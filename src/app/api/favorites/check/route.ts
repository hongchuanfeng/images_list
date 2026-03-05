import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const imageId = searchParams.get('image_id');

    if (!imageId) {
      return NextResponse.json(
        { error: '缺少图片ID' },
        { status: 400 }
      );
    }

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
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

    // 检查是否已收藏
    const { data: favorite, error: favoriteError } = await client
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('image_id', parseInt(imageId))
      .single();

    if (favoriteError && favoriteError.code !== 'PGRST116') {
      console.error('检查收藏状态失败:', favoriteError);
      return NextResponse.json(
        { error: '检查收藏状态失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      is_favorited: !!favorite
    });

  } catch (error) {
    console.error('检查收藏状态错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}
