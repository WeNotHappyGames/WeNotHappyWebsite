/* WeNotHappy shared authentication + cloud-save helpers. */
(() => {
  const SUPABASE_URL = 'https://pjivhregyvhsdcwpcsat.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_0nMhdkhYaBVwIApJ2Zjk0A_7tyNYpVr';
  const GAME_SAVE_KEY = 'dfidle-save';
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'wnh-auth-session' }
  });
  window.WNH = { supabase: client, user: null };

  async function refreshUser() {
    const { data } = await client.auth.getUser();
    window.WNH.user = data?.user || null;
    document.querySelectorAll('[data-wnh-account-label]').forEach(el => el.textContent = window.WNH.user ? 'Account' : 'Log in');
    if (window.WNH.user && location.pathname.includes('/darkdungeonidle/')) {
      try { const local = JSON.parse(localStorage.getItem(GAME_SAVE_KEY) || 'null'); if (local) window.WNH.queueDDISave(local); } catch (_) {}
    }
    return window.WNH.user;
  }

  function addAccountLink() {
    // The account entry point lives on the main WeNotHappy site only.
    if (location.pathname.includes('/darkdungeonidle/') || location.pathname.includes('/murkduels/')) return;
    if (!document.getElementById('wnh-account-style')) {
      const style = document.createElement('style'); style.id = 'wnh-account-style';
      style.textContent = '.wnh-account-link{position:fixed;z-index:1000;right:22px;top:18px;display:flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid #76516f;border-radius:30px;background:rgba(16,9,20,.94);color:#f1d7e7;text-decoration:none;font:600 12px/1 Arial,sans-serif;letter-spacing:.04em;box-shadow:0 4px 18px #0008;backdrop-filter:blur(8px)}.wnh-account-link:hover,.wnh-account-link:focus-visible{background:#45243f;border-color:#d29abb;outline:2px solid #d29abb;outline-offset:2px}@media(max-width:620px){.wnh-account-link{top:12px;right:12px;padding:11px 14px;font-size:12px}}';
      document.head.appendChild(style);
    }
    if (document.querySelector('.wnh-account-link')) return;
    const a = document.createElement('a');
    a.className = 'wnh-account-link';
    a.href = '/account.html';
    a.innerHTML = '<span aria-hidden="true">♙</span> <span data-wnh-account-label>Log in</span>';
    a.setAttribute('aria-label', 'WeNotHappy account');
    document.body.appendChild(a);
  }

  async function cloudSave(gameId, saveData) {
    const user = await refreshUser();
    if (!user || !saveData) return { skipped: true };
    const { data: current, error: readError } = await client.from('game_saves').select('save_data,updated_at').eq('user_id', user.id).eq('game_id', gameId).maybeSingle();
    if (readError) throw readError;
    const localTime = Number(saveData.savedAt || 0);
    const cloudTime = Number(current?.save_data?.savedAt || (current?.updated_at ? Date.parse(current.updated_at) : 0));
    if (cloudTime > localTime) return { newerCloud: true, cloud: current.save_data };
    const { error } = await client.from('game_saves').upsert({ user_id: user.id, game_id: gameId, save_data: saveData, updated_at: new Date().toISOString() }, { onConflict: 'user_id,game_id' });
    if (error) throw error;
    return { saved: true };
  }
  window.WNH.cloudSave = cloudSave;

  // DDI keeps localStorage as its primary save. Cloud sync is an additional backup.
  let cloudTimer = null;
  window.WNH.queueDDISave = saveData => {
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(async () => {
      try {
        const result = await cloudSave('dark-dungeon-idle', saveData);
        if (result.newerCloud && !window.WNH.cloudConflictShown) {
          window.WNH.cloudConflictShown = true;
          if (confirm('A newer Dark Dungeon Idle save exists in your WeNotHappy account. Load that cloud save? This will replace the save in this browser.')) {
            localStorage.setItem(GAME_SAVE_KEY, JSON.stringify(result.cloud)); location.reload();
          }
        }
      } catch (err) { console.warn('WeNotHappy cloud save failed:', err.message || err); }
    }, 2200);
  };

  // Show the floating login link on the main website homepage only.
  const pagePath = location.pathname.replace(/\/+$/, '') || '/';
  if (pagePath === '/' || pagePath === '/index.html') addAccountLink();
  refreshUser().catch(() => {});
  client.auth.onAuthStateChange((_event, session) => {
    window.WNH.user = session?.user || null;
    document.querySelectorAll('[data-wnh-account-label]').forEach(el => el.textContent = window.WNH.user ? 'Account' : 'Log in');
    if (window.WNH.user && location.pathname.includes('/darkdungeonidle/')) {
      try { const local = JSON.parse(localStorage.getItem(GAME_SAVE_KEY) || 'null'); if (local) window.WNH.queueDDISave(local); } catch (_) {}
    }
  });
})();
