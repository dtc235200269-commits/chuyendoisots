const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed' }, 405);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = request.headers.get('apikey');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return jsonResponse({ error: 'Backend authentication is not configured.' }, 500);
  }

  let credentials: { username?: string; password?: string };
  try { credentials = await request.json(); }
  catch { return jsonResponse({ error: 'Invalid request.' }, 400); }

  const username = String(credentials.username || '').trim().toLowerCase();
  const password = String(credentials.password || '');
  if (!/^[a-z0-9._-]{3,30}$/.test(username) || !password) {
    return jsonResponse({ error: 'Tài khoản hoặc mật khẩu chưa đúng.' }, 401);
  }

  try {
    const profilesUrl = new URL('/rest/v1/profiles', supabaseUrl);
    profilesUrl.search = new URLSearchParams({ select: 'id', username: 'eq.' + username, limit: '1' }).toString();
    const profileResponse = await fetch(profilesUrl, {
      headers: { apikey: serviceRoleKey, Authorization: 'Bearer ' + serviceRoleKey },
    });
    if (!profileResponse.ok) throw new Error('Could not look up account.');
    const profiles = await profileResponse.json();
    const profile = profiles[0];
    if (!profile?.id) return jsonResponse({ error: 'Tài khoản hoặc mật khẩu chưa đúng.' }, 401);

    const accountResponse = await fetch(supabaseUrl + '/auth/v1/admin/users/' + profile.id, {
      headers: { apikey: serviceRoleKey, Authorization: 'Bearer ' + serviceRoleKey },
    });
    if (!accountResponse.ok) throw new Error('Could not load account.');
    const account = await accountResponse.json();
    if (!account.email) return jsonResponse({ error: 'Tài khoản hoặc mật khẩu chưa đúng.' }, 401);

    const loginResponse = await fetch(supabaseUrl + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: account.email, password }),
    });
    const loginResult = await loginResponse.json();
    if (!loginResponse.ok) return jsonResponse({ error: 'Tài khoản hoặc mật khẩu chưa đúng.' }, 401);
    return jsonResponse(loginResult);
  } catch (error) {
    console.error('Username login failed:', error);
    return jsonResponse({ error: 'Không thể xác thực lúc này. Vui lòng thử lại.' }, 500);
  }
});
