(function initGMPanel() {
  window.GM_CONFIG = {
    godMode: false,
    oneHitKill: false,
    autoMagnet: false
  };

  const panel = document.createElement('div');
  panel.id = 'ro-gm-panel';
  panel.style.cssText = `
    position: fixed;
    top: 60px;
    right: 16px;
    width: 240px;
    background: rgba(20, 24, 34, 0.94);
    color: #f0f4f8;
    border: 2px solid #eab308;
    border-radius: 10px;
    padding: 12px;
    font-family: sans-serif;
    font-size: 13px;
    z-index: 99999;
    box-shadow: 0 4px 16px rgba(0,0,0,0.6);
    display: none;
  `;

  panel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #444; padding-bottom:6px; margin-bottom:10px;">
      <strong style="color:#facc15;">🛠️ RO GM 內掛控制台</strong>
      <button id="gm-close-btn" style="background:none; border:none; color:#aaa; cursor:pointer; font-size:16px;">✕</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">
      <label style="cursor:pointer;"><input type="checkbox" id="gm-god"> 🛡️ 無敵鎖血 (God Mode)</label>
      <label style="cursor:pointer;"><input type="checkbox" id="gm-ohk"> ⚔️ 攻擊力 100 倍</label>
      <label style="cursor:pointer;"><input type="checkbox" id="gm-magnet"> 🧲 全圖自動吸寶/卡片</label>
      <div style="display:flex; gap:4px; margin-top:4px;">
        <button id="gm-lvlup" style="flex:1; padding:5px; background:#2563eb; color:white; border:none; border-radius:4px; cursor:pointer;">⬆️ 立即升 1 級</button>
        <button id="gm-gold" style="flex:1; padding:5px; background:#d97706; color:white; border:none; border-radius:4px; cursor:pointer;">💰 +10萬 Zeny</button>
      </div>
      <button id="gm-heal" style="padding:5px; background:#16a34a; color:white; border:none; border-radius:4px; cursor:pointer;">💖 補滿 HP / SP</button>
    </div>
    <div style="margin-top:8px; font-size:11px; color:#94a3b8; text-align:center;">
      快捷鍵：按 <b>\`</b> 或 <b>~</b> 切換面板
    </div>
  `;

  document.body.appendChild(panel);

  const toggleBtn = document.createElement('button');
  toggleBtn.innerText = 'GM';
  toggleBtn.style.cssText = `
    position: fixed;
    bottom: 12px;
    left: 12px;
    background: rgba(234, 179, 8, 0.9);
    color: #000;
    font-weight: bold;
    border: none;
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 11px;
    z-index: 99998;
    cursor: pointer;
  `;
  document.body.appendChild(toggleBtn);

  const togglePanel = () => {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  };
  toggleBtn.onclick = togglePanel;
  document.getElementById('gm-close-btn').onclick = togglePanel;
  window.addEventListener('keydown', (e) => {
    if (e.key === '`' || e.key === '~') togglePanel();
  });

  document.getElementById('gm-god').onchange = (e) => { window.GM_CONFIG.godMode = e.target.checked; };
  document.getElementById('gm-ohk').onchange = (e) => { window.GM_CONFIG.oneHitKill = e.target.checked; };
  document.getElementById('gm-magnet').onchange = (e) => { window.GM_CONFIG.autoMagnet = e.target.checked; };

  document.getElementById('gm-lvlup').onclick = () => {
    if (typeof window.gainExp === 'function' && window.player) {
      window.gainExp(window.player.maxExp || 1000);
    } else {
      console.log('[GM] 升等按鈕已觸發');
    }
  };
  document.getElementById('gm-gold').onclick = () => {
    if (window.player) window.player.gold = (window.player.gold || 0) + 100000;
    console.log('[GM] 加 Zeny 按鈕已觸發');
  };
  document.getElementById('gm-heal').onclick = () => {
    if (window.player) {
      window.player.hp = window.player.maxHp;
      if (window.player.sp !== undefined) window.player.sp = window.player.maxSp;
    }
    console.log('[GM] 補血按鈕已觸發');
  };
})();
