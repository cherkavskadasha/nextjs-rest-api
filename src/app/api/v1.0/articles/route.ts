import { NextRequest, NextResponse } from 'next/server';

interface Article {
  id: number;
  content: string;
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('Authorization');
  
  if (!authHeader) {
    return NextResponse.json(
      { message: "You are not authorized!" },
      { status: 403 }
    );
  }

  const articles: Article[] = [
    { id: 1, content: "Перша стаття" },
    { id: 2, content: "Друга стаття" }
  ];

  const response = NextResponse.json(articles);

  response.cookies.set('I_love_next', 'false');

  response.headers.set('X-NEXTJS', 'lame');

  return response;
}