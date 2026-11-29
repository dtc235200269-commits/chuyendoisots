const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const clientSource = fs.readFileSync(path.join(__dirname, '..', 'supabase-client.js'), 'utf8');

function createBackend(fetch) {
  const createStorage = () => {
    const values = new Map();
    return {
      getItem: (key) => values.get(key) || null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    };
  };
  const localStorage = createStorage();
  const sessionStorage = createStorage();
  const window = { AQUASENSE_SUPABASE: { url: 'https://example.supabase.co', anonKey: 'public-key' } };
  vm.runInNewContext(clientSource, { window, localStorage, sessionStorage, fetch, console });
  return { backend: window.aquasenseBackend, localStorage, sessionStorage };
}

function jsonResponse(body, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

test('signUp normalizes email and returns an immediate Supabase session', async () => {
  let request;
  const session = { access_token: 'access', refresh_token: 'refresh' };
  const { backend } = createBackend(async (url, options) => {
    request = { url, body: JSON.parse(options.body) };
    return jsonResponse(session);
  });

  assert.deepEqual(await backend.signUp('  USER@gmail.com ', 'strong-pass', 'user'), session);
  assert.equal(request.url, 'https://example.supabase.co/auth/v1/signup');
  assert.equal(request.body.email, 'user@gmail.com');
});

test('signUp accepts a valid disposable-email domain', async () => {
  let submittedEmail;
  const { backend } = createBackend(async (_url, options) => {
    submittedEmail = JSON.parse(options.body).email;
    return jsonResponse({ access_token: 'access', refresh_token: 'refresh' });
  });

  await backend.signUp('  test1@mailinator.com ', 'strong-pass', 'user');
  assert.equal(submittedEmail, 'test1@mailinator.com');
});

test('signUp accepts and normalizes a Gmail plus alias', async () => {
  let submittedEmail;
  const { backend } = createBackend(async (_url, options) => {
    submittedEmail = JSON.parse(options.body).email;
    return jsonResponse({ access_token: 'access', refresh_token: 'refresh' });
  });

  await backend.signUp('  Aqua.User+pond@gmail.com  ', 'strong-pass', 'user');
  assert.equal(submittedEmail, 'aqua.user+pond@gmail.com');
});

test('signUp rejects malformed email and short passwords without a network request', async () => {
  let requests = 0;
  const { backend } = createBackend(async () => {
    requests += 1;
    return jsonResponse({});
  });

  await assert.rejects(backend.signUp('not-an-email', 'strong-pass', 'user'), /email hợp lệ/);
  await assert.rejects(backend.signUp('user..name@gmail.com', 'strong-pass', 'user'), /email hợp lệ/);
  await assert.rejects(backend.signUp('test@invalid_domain.com', 'strong-pass', 'user'), /email hợp lệ/);
  await assert.rejects(backend.signUp('user@gmail.com', 'short', 'user'), /ít nhất 8 ký tự/);
  assert.equal(requests, 0);
});

test('signUp surfaces duplicate-email errors from Supabase', async () => {
  const { backend } = createBackend(async () => jsonResponse({ msg: 'User already registered' }, 422));
  await assert.rejects(backend.signUp('user@gmail.com', 'strong-pass', 'user'), (error) => {
    assert.equal(error.status, 422);
    assert.match(error.message, /already registered/);
    return true;
  });
});

test('signUp preserves Supabase rate-limit responses', async () => {
  const { backend } = createBackend(async () => jsonResponse({ msg: 'Too many requests' }, 429));
  await assert.rejects(backend.signUp('user@gmail.com', 'strong-pass', 'user'), (error) => {
    assert.equal(error.status, 429);
    assert.match(error.message, /Too many requests/);
    return true;
  });
});

test('requireVerifiedEmail blocks unverified profiles and allows verified profiles', async (t) => {
  for (const verified of [false, true]) {
    await t.test(`email_verified=${verified}`, async () => {
      const { backend } = createBackend(async (url) => {
        if (url.endsWith('/auth/v1/user')) return jsonResponse({ id: 'user-id', email: 'user@gmail.com' });
        if (url.includes('/rest/v1/profiles')) return jsonResponse([{ username: 'user', role: 'employee', email_verified: verified }]);
        throw new Error(`Unexpected request: ${url}`);
      });
      backend.persistSession({
        access_token: 'access',
        refresh_token: 'refresh',
        expires_at: Math.floor(Date.now() / 1000) + 3600,
      }, false);

      if (verified) {
        assert.equal((await backend.requireVerifiedEmail()).email_verified, true);
      } else {
        await assert.rejects(backend.requireVerifiedEmail(), /xác minh địa chỉ email/);
      }
    });
  }
});
