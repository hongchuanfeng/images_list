import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startIdParam = searchParams.get('startId');
  const endIdParam = searchParams.get('endId');
  const limit = parseInt(searchParams.get('limit') || '20');
  const page = parseInt(searchParams.get('page') || '1');

  const offset = (page - 1) * limit;

  let query = supabase
    .from('images')
    .select('id, tencent_url, alt, created_at', { count: 'exact' });

  // 添加 ID 范围过滤
  if (startIdParam) {
    const startId = parseInt(startIdParam);
    if (!isNaN(startId)) {
      query = query.gte('id', startId);
    }
  }

  if (endIdParam) {
    const endId = parseInt(endIdParam);
    if (!isNaN(endId)) {
      query = query.lte('id', endId);
    }
  }

  const { data, error, count } = await query
    .order('id', { ascending: true })
    .range(offset, offset + limit - 1);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    data: data || [],
    total: count || 0,
    page,
    limit,
  });
}
