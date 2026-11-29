(() => {
  const config = window.AQUASENSE_SUPABASE || {};
  const sessionKey = 'aquasense-supabase-session-v1';

  function projectUrl() {
    return String(config.url || '').replace(/\/+$/, '');
  }

  function isConfigured() {
    return Boolean(config.url && config.anonKey);
  }

  function getStoredSession() {
    for (const storage of [localStorage, sessionStorage]) {
      try {
        const session = JSON.parse(storage.getItem(sessionKey) || 'null');
        if (session?.access_token && session?.refresh_token) return { session, storage };
      } catch (error) {
        console.error('Không thể đọc phiên đăng nhập:', error);
        storage.removeItem(sessionKey);
      }
    }
    return null;
  }

  function persistSession(session, remember) {
    localStorage.removeItem(sessionKey);
    sessionStorage.removeItem(sessionKey);
    (remember ? localStorage : sessionStorage).setItem(sessionKey, JSON.stringify({
      ...session,
      expires_at: session.expires_at || Math.floor(Date.now() / 1000) + Number(session.expires_in || 3600),
    }));
  }

  function clearSession() {
    localStorage.removeItem(sessionKey);
    sessionStorage.removeItem(sessionKey);
  }

  async function signOut() {
    try {
      const accessToken = await getAccessToken();
      const response = await fetch(`${projectUrl()}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: config.anonKey, Authorization: `Bearer ${accessToken}` },
      });
      if (!response.ok) await readResponse(response);
    } finally {
      clearSession();
    }
  }

  async function readResponse(response) {
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(body.msg || body.message || body.error_description || body.error || 'Yêu cầu đến máy chủ thất bại.');
      error.status = response.status;
      throw error;
    }
    return body;
  }

  async function authRequest(path, body) {
    const response = await fetch(`${projectUrl()}/auth/v1/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: config.anonKey },
      body: JSON.stringify(body),
    });
    return readResponse(response);
  }

  function isValidEmail(email) {
    if (email.length > 254) return false;
    const parts = email.split('@');
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    if (!local || local.length > 64 || !domain || !domain.includes('.')) return false;
    if (!/^[a-z0-9._%+-]+$/i.test(local) || local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
    return domain.split('.').every((label) => (
      label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label)
    ));
  }

  async function refreshSession(stored) {
    const refreshed = await authRequest('token?grant_type=refresh_token', { refresh_token: stored.session.refresh_token });
    persistSession(refreshed, stored.storage === localStorage);
    return { session: refreshed, storage: stored.storage };
  }

  async function validStoredSession() {
    const stored = getStoredSession();
    if (!stored) return null;
    if (Number(stored.session.expires_at) <= Math.floor(Date.now() / 1000) + 60) {
      try {
        return await refreshSession(stored);
      } catch (error) {
        clearSession();
        throw error;
      }
    }
    return stored;
  }

  async function getAccessToken() {
    const stored = await validStoredSession();
    if (!stored) throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
    return stored.session.access_token;
  }

  async function signUp(email, password, username) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      throw new Error('Vui lòng nhập địa chỉ email hợp lệ.');
    }
    if (String(password || '').length < 8) {
      throw new Error('Mật khẩu cần ít nhất 8 ký tự.');
    }
    return authRequest('signup', {
      email: normalizedEmail,
      password,
      data: { username },
    });
  }

  async function signIn(login, password, remember) {
    const identifier = login.trim().toLowerCase();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
    const result = isEmail
      ? await authRequest('token?grant_type=password', { email: identifier, password })
      : await readResponse(await fetch(`${projectUrl()}/functions/v1/username-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: config.anonKey },
        body: JSON.stringify({ username: identifier, password }),
      }));
    persistSession(result, remember);
    return result;
  }

  async function apiRequest(path, options = {}) {
    const accessToken = await getAccessToken();
    const response = await fetch(`${projectUrl()}/rest/v1/${path}`, {
      ...options,
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${accessToken}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
    return readResponse(response);
  }

  async function getUserProfile() {
    const userResponse = await fetch(`${projectUrl()}/auth/v1/user`, {
      headers: { apikey: config.anonKey, Authorization: `Bearer ${await getAccessToken()}` },
    });
    const user = await readResponse(userResponse);
    const profiles = await apiRequest(`profiles?id=eq.${encodeURIComponent(user.id)}&select=username,role,email_verified`);
    if (!profiles.length) throw new Error('Không tìm thấy hồ sơ tài khoản. Hãy chạy lệnh SQL cài đặt backend.');
    return { id: user.id, email: user.email, ...profiles[0] };
  }

  async function requireVerifiedEmail() {
    const profile = await getUserProfile();
    if (profile.email_verified !== true) {
      throw new Error('Hãy xác minh địa chỉ email trước khi thực hiện thao tác này.');
    }
    return profile;
  }

  async function loadFarmData(userId) {
    const rows = await apiRequest(`farm_data?user_id=eq.${encodeURIComponent(userId)}&select=payload`);
    return rows.length ? rows[0].payload : null;
  }

  async function saveFarmData(userId, payload) {
    await apiRequest('farm_data?on_conflict=user_id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ user_id: userId, payload, updated_at: new Date().toISOString() }),
    });
  }

  window.aquasenseBackend = {
    isConfigured,
    signUp,
    signIn,
    getUserProfile,
    requireVerifiedEmail,
    loadFarmData,
    saveFarmData,
    signOut,
    persistSession,
    clearSession,
    validStoredSession,
  };
})();
