export const config = { runtime: 'edge' };

export default async function handler(req) {
  const { searchParams } = new URL(req.url);
  const streamUrl = searchParams.get('url');

  if (!streamUrl) return new Response('URL manquante', { status: 400 });

  try {
    const response = await fetch(decodeURIComponent(streamUrl), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': '*/*',
        'Accept-Language': 'fr-FR,fr;q=0.9',
        'Referer': 'https://www.nrj.fr/',
        'Origin': 'https://www.nrj.fr',
      },
      redirect: 'follow',
    });

    console.log('Status:', response.status);
    console.log('Content-Type:', response.headers.get('content-type'));

    return new Response(response.body, {
      status: response.status,
      headers: {
        'Content-Type': response.headers.get('content-type') || 'audio/mpeg',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache',
      }
    });
  } catch (e) {
    return new Response('Erreur: ' + e.message, { status: 500 });
  }
}
