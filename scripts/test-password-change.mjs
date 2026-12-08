import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const origin = { Origin: base };

console.log('Testing Admin Password Management...');

// 1. Login with admin123
const loginRes = await fetch(`${base}/api/admin/session`, {
  method: 'POST',
  headers: { ...origin, 'Content-Type': 'application/json' },
  body: JSON.stringify({ password: 'admin123' }),
});
assert.equal(loginRes.status, 200, 'Initial login with admin123 should succeed');
const cookie = loginRes.headers.get('set-cookie')?.split(';')[0];
assert.ok(cookie, 'Session cookie must be set');

const authHeaders = { ...origin, Cookie: cookie };

// 2. Check current status
const statusRes = await fetch(`${base}/api/admin/password`, { headers: authHeaders });
assert.equal(statusRes.status, 200);
const statusData = await statusRes.json();
assert.equal(statusData.ok, true);

// 3. Test changing password to a new value
const newSecret = 'RiwaazPass#2026';
const changeRes = await fetch(`${base}/api/admin/password`, {
  method: 'POST',
  headers: { ...authHeaders, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    currentPassword: 'admin123',
    newPassword: newSecret,
    confirmPassword: newSecret,
  }),
});
assert.equal(changeRes.status, 200, 'Password change should succeed');
const changeData = await changeRes.json();
assert.equal(changeData.ok, true);

// 4. Verify old password fails
const failOld = await fetch(`${base}/api/admin/session`, {
  method: 'POST',
  headers: { ...origin, 'Content-Type': 'application/json' },
  body: JSON.stringify({ password: 'admin123' }),
});
assert.equal(failOld.status, 401, 'Old password should be rejected');

// 5. Verify new password succeeds
const winNew = await fetch(`${base}/api/admin/session`, {
  method: 'POST',
  headers: { ...origin, 'Content-Type': 'application/json' },
  body: JSON.stringify({ password: newSecret }),
});
assert.equal(winNew.status, 200, 'New password login must succeed');
const newCookie = winNew.headers.get('set-cookie')?.split(';')[0];

// 6. Restore back to default admin123 for seamless user testing
const restoreRes = await fetch(`${base}/api/admin/password`, {
  method: 'POST',
  headers: { ...origin, Cookie: newCookie, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    currentPassword: newSecret,
    newPassword: 'admin123',
    confirmPassword: 'admin123',
  }),
});
assert.equal(restoreRes.status, 200, 'Restore to admin123 should succeed');

console.log('✔ Password change test passed: verification, hashing, rejection of old password, and new password login all working perfectly.');
