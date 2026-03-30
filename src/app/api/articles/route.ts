import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const targetUrl = new URL('/api/v1.0/articles', request.url);

  const response = await fetch(targetUrl.toString(), {
    headers: request.headers,
  });

  return response;
}