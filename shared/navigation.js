(() => {
  const root = new URL('../', document.currentScript.src);
  const mount = document.getElementById('site-navigation');
  if (!mount) return;
  const path = location.pathname.slice(root.pathname.length).replace(/index\.html$/, '').replace(/\/$/, '');
  const [module, page = ''] = path.split('/');
  const modules = {
    'Mini-Ligue': [['Infos','ℹ️ Infos'],['Dashboards','📊 Voir classements & résultats'],['Saisie','✏️ Saisir un résultat'],['SignInSignOut',"👤 S’inscrire / Se désinscrire"],['RGPD','🛡️ RGPD']],
    'Tournois': [['','ℹ️ Infos'],['Dashboards','📊 Voir classements & résultats'],['Saisie','✏️ Saisir un résultat'],['SignInSignOut','👤 S’inscrire / Se désinscrire']]
  };
  if (!Object.hasOwn(modules,module)) return;
  const url = p => new URL(p,root).href;
  const link = (label, target, active, cls, current) => {
    const a = document.createElement('a');
    a.className = cls + (active ? ' active' : '');
    a.href = url(target); a.textContent = label;
    if(active) a.setAttribute('aria-current',current);
    return a;
  };
  mount.innerHTML = `<header class="ml-topbar"><div class="ml-header-main"><div class="ml-header-text"><h1 class="ml-title">TC Thonon Squash</h1><div class="ml-subtitle"></div></div><img class="ml-logo" alt="TC Thonon Squash"></div></header><nav class="module-nav" aria-label="Navigation principale"><div class="module-nav-inner"></div></nav><nav class="ml-nav"><div class="ml-nav-inner"></div></nav>`;
  mount.querySelector('.ml-subtitle').textContent = module;
  mount.querySelector('.ml-logo').src = url('assets/icons/TC-Thonon-Squash-Logo.png');
  const main = mount.querySelector('.module-nav-inner');
  for (const [name,label] of [['Mini-Ligue','🏆 Mini-Ligue'],['Tournois','🎾 Tournois']]) main.append(link(label,name==='Mini-Ligue'?'Mini-Ligue/Infos/':name+'/',name===module,'module-nav-btn','true'));
  const sub = mount.querySelector('.ml-nav-inner');
  sub.parentElement.setAttribute('aria-label','Navigation '+module);
  sub.classList.toggle('single',modules[module].length===1);
  for (const [key,label] of modules[module]) sub.append(link(label,module+'/'+(key?key+'/':''),key===page,'ml-nav-btn',path.includes('/Arbitrage')?'location':'page'));
})();
