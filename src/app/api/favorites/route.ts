import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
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

    const client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    // 验证 token 并获取用户信息
    const { data: { user }, error: userError } = await client.auth.getUser(token);

    if (userError || !user) {
      return NextResponse.json(
        { error: '无效的令牌' },
        { status: 401 }
      );
    }

    // 获取用户的收藏列表，关联images表获取图片信息
    const { data: favorites, error: favoritesError } = await client
      .from('favorites')
      .select(`
        id,
        created_at,
        image_id,
        images (
          id,
          tencent_url,
          alt,
          created_at
        )
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (favoritesError) {
      console.error('获取收藏列表失败:', favoritesError);
      return NextResponse.json(
        { error: '获取收藏列表失败' },
        { status: 500 }
      );
    }

    // 格式化返回数据
    const formattedFavorites = favorites?.map(fav => {
      // 处理 images 可能是数组或对象的情况
      const imageData = Array.isArray(fav.images) ? fav.images[0] : fav.images;
      return {
        id: fav.id,
        created_at: fav.created_at,
        image: imageData ? {
          id: imageData.id,
          url: imageData.tencent_url,
          alt: imageData.alt,
          created_at: imageData.created_at
        } : null
      };
    }) || [];

    return NextResponse.json({
      favorites: formattedFavorites
    });

  } catch (error) {
    console.error('获取收藏列表错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

