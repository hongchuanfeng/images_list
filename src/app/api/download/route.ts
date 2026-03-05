import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');
  const filename = searchParams.get('filename') || 'image.jpg';

  if (!imageUrl) {
    return NextResponse.json({ error: '缺少图片URL' }, { status: 400 });
  }

  try {
    // 从URL获取图片
    const response = await fetch(imageUrl);
    
    if (!response.ok) {
      return NextResponse.json({ error: '无法下载图片' }, { status: response.status });
    }

    const imageBuffer = await response.arrayBuffer();

    // 返回图片数据，设置正确的响应头
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': response.headers.get('Content-Type') || 'image/jpeg',
        'Content-Disposition': `attachment; filename="${encodeURIComponent(filename)}"`,
      },
    });
  } catch (error) {
    console.error('下载图片失败:', error);
    return NextResponse.json({ error: '下载失败' }, { status: 500 });
  }
}

