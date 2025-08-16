export async function onRequest(context) {
  try {
    // [수정] 하드코딩된 키 대신, Cloudflare 환경 변수에서 키를 불러옵니다.
    const apiKey = context.env.YOUTUBE_API_KEY;

    // 테스트용 채널 ID (아라하시 타비)
    const channelId = 'UC-1-O5I0tG6vj0wA_G26qAQ';
    
    // YouTube API 요청 주소
    const apiUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${apiKey}`;

    // fetch를 사용해 YouTube API에 데이터 요청
    const youtubeResponse = await fetch(apiUrl);

    if (!youtubeResponse.ok) {
      throw new Error(`YouTube API error! status: ${youtubeResponse.status}`);
    }

    const data = await youtubeResponse.json();

    // 브라우저(프론트엔드)에 JSON 데이터를 성공적으로 전송
    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error fetching YouTube data:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}