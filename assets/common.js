/* EENT Y4 — shared helpers */
(function(){
  const store = {
    get(k, d){ try{ const v = localStorage.getItem('ey4:' + k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
    set(k, v){ try{ localStorage.setItem('ey4:' + k, JSON.stringify(v)); }catch(e){} }
  };
  window.SY4 = { store };

  // theme
  const t = store.get('theme', null);
  if (t) document.documentElement.setAttribute('data-theme', t);
  window.SY4.toggleTheme = function(){
    const cur = document.documentElement.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nx = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nx); store.set('theme', nx);
  };

  window.SY4.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.SY4.cat = id => (window.CATS || []).find(c => c.id === id) || {id, name:id, icon:'•'};
  window.SY4.qs = () => new URLSearchParams(location.search);
  window.SY4.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  window.SY4.header = function(active){
    const links = [['index.html','หน้าแรก','home'],['summary.html','สรุปเนื้อหา','summary'],['exam.html','ข้อสอบเก่า','exam'],['guess.html','เก็งข้อสอบ','guess']];
    const el = document.createElement('header');
    el.className = 'topbar';
    el.innerHTML = '<div class="topbar-in"><a class="brand" href="index.html"><span class="logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span><span>EENT Y4<span class="full"> · PSU</span></span></a>' +
      '<nav class="nav">' + links.map(l => `<a href="${l[0]}" class="${l[2] === active ? 'on' : ''}">${l[1]}</a>`).join('') + '</nav>' +
      '<button class="theme-btn" title="สลับโหมดมืด/สว่าง" aria-label="สลับโหมดมืด/สว่าง"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg></button></div>';
    document.body.prepend(el);
    el.querySelector('.theme-btn').onclick = window.SY4.toggleTheme;
    const on = el.querySelector('.nav a.on'); if (on) { const nv = el.querySelector('.nav'); nv.scrollLeft = on.offsetLeft - nv.offsetLeft - (nv.clientWidth - on.offsetWidth) / 2; }
  };

  window.SY4.lightbox = function(src){
    const d = document.createElement('div'); d.className = 'lightbox';
    d.innerHTML = `<img src="${src}" alt="">`; d.onclick = () => d.remove(); document.body.appendChild(d);
  };
})();
