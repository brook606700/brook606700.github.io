(function(){
  // Mobile menu
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function(){
      var open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ navLinks.classList.remove('open'); });
    });
  }

  // 10-Stamp Dual Pilgrim Tracker
  var STORAGE_KEY = 'brook_kumano_stamps_v1';
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e){ saved = []; }
  var stampCards = document.querySelectorAll('.stamp-card');
  var countEl = document.getElementById('stampCount');
  var fillEl = document.getElementById('stampFill');
  var resetBtn = document.getElementById('stampReset');

  function syncStamps(){
    var doneCount = 0;
    stampCards.forEach(function(card){
      var id = Number(card.getAttribute('data-stamp-id'));
      var isDone = saved.indexOf(id) !== -1;
      card.classList.toggle('done', isDone);
      card.setAttribute('aria-pressed', isDone ? 'true' : 'false');
      if (isDone) doneCount++;
    });
    if (countEl) countEl.textContent = doneCount + ' / 10';
    if (fillEl) fillEl.style.width = (doneCount * 10) + '%';
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch(e){}
  }

  stampCards.forEach(function(card){
    card.addEventListener('click', function(e){
      if (e.target.closest('a')) return;
      var id = Number(card.getAttribute('data-stamp-id'));
      var idx = saved.indexOf(id);
      if (idx === -1) saved.push(id); else saved.splice(idx, 1);
      syncStamps();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function(){
      saved = [];
      syncStamps();
    });
  }
  syncStamps();

  // Detail Modal for Guides & Days
  var modal = document.getElementById('detailModal');
  var mEyebrow = document.getElementById('modalEyebrow');
  var mTitle = document.getElementById('modalTitle');
  var mText = document.getElementById('modalText');
  var mClose = document.getElementById('modalClose');

  function openModal(eyebrow, title, text){
    if (!modal) return;
    mEyebrow.textContent = eyebrow || '';
    mTitle.textContent = title || '';
    mText.textContent = text || '';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-modal-title]').forEach(function(el){
    el.addEventListener('click', function(){
      openModal(
        el.getAttribute('data-modal-eyebrow'),
        el.getAttribute('data-modal-title'),
        el.getAttribute('data-modal-text')
      );
    });
  });
  if (mClose) mClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function(e){ if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeModal(); });

  // Image protection: block right-click save, drag and long-press on images
  document.addEventListener('contextmenu', function(e){
    var t = e.target;
    if (t && t.closest && t.closest('img, .photo-card, .hero-visual, .stage-photo, .last-image, .video-frame')) {
      e.preventDefault();
    }
  });
  document.addEventListener('dragstart', function(e){
    if (e.target && e.target.closest && e.target.closest('img, a')) e.preventDefault();
  });
})();
