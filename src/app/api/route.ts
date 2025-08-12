// src/app/api/route.ts
import axios from 'axios';

export async function GET() {
  try {
    const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } = process.env;

    if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) {
      return new Response(JSON.stringify({ error: "Missing Spotify credentials" }), { status: 500 });
    }

    const auth = Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString('base64');

    // Get access token
    const tokenResp = await axios.post(
      'https://accounts.spotify.com/api/token',
      'grant_type=client_credentials',
      {
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    const accessToken = tokenResp.data.access_token;
    const artistId = "1m1LEnibEhbcsnn6f0jsrT";

    // Fetch top tracks
    const tracksResp = await axios.get(
      `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=IN`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    // Return only first 6 tracks with necessary data
    const trimmedTracks = tracksResp.data.tracks.slice(0, 6).map((track: any) => ({
      id: track.id,
      name: track.name,
      album: {
        name: track.album.name,
        images: track.album.images,
      },
      artists: track.artists.map((artist: any) => ({
        name: artist.name,
        id: artist.id,
      })),
      external_urls: track.external_urls,
    }));

    return new Response(JSON.stringify({ tracks: trimmedTracks }), {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=300', // optional: cache for 5 mins
      },
    });

  } catch (err: any) {
    console.error("Spotify fetch error:", err.response?.data || err.message);
    return new Response(JSON.stringify({ error: "Failed to fetch tracks" }), { status: 500 });
  }
}
