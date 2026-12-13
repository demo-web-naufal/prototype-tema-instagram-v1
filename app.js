(() => {
  const config = window.WEDDING_CONFIG || {};
  const couple = config.couple || {};
  const event = config.event || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const slides = $$('.story-slide');
  const navButtons = $$('.nav-story');
  const progressButtons = $$('.progress-segment');
  const toast = $('#toast');
  let current = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let toastTimer;

  const coupleName = couple.shortLabel || `${couple.firstName || 'Naufal'} & ${couple.secondName || 'Anu'}`;
  const fullDateLabel = event.dateLabel || 'Minggu, 15 Agustus 2027';

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  function applyConfig() {
    setText('coupleShort', coupleName);
    setText('storyAccountName', coupleName);
    setText('storyAge', event.dateShort || '15 Aug 2027');
    setText('coverNames', `${couple.firstName || 'Naufal'} &\n${couple.secondName || 'Anu'}`);
    setText('coverDate', event.dateUpper || 'SUNDAY, 15 AUGUST 2027');
    setText('storyDescription', couple.story || 'Dua perjalanan hidup bertemu dan memilih untuk berjalan bersama.');
    setText('akadDate', fullDateLabel);
    setText('receptionDate', fullDateLabel);
    setText('akadTime', event.akadTime || '08.00 WIB – selesai');
    setText('receptionTime', event.receptionTime || '11.00 – 15.00 WIB');
    setText('venueName', event.venue || 'Nama lokasi acara');
    setText('venueAddress', event.address || 'Alamat lokasi acara');
    setText('sideVenue', event.venue || 'Nama lokasi acara');
    setText('sideVenueAddress', event.city || event.address || 'Indonesia');
    setText('sideAkadTime', event.akadTime || '08.00 WIB');
    setText('sideReceptionTime', event.receptionTime || '11.00 – 15.00 WIB');
    setText('headerDate', event.dateShort ? event.dateShort.toUpperCase() : '15 AGUSTUS 2027');
    setText('yearNow', String(new Date().getFullYear()));
    const mapUrl = event.mapUrl || 'https://maps.google.com';
    ['mapLink', 'sideMapLink'].forEach(id => { const el = document.getElementById(id); if (el) el.href = mapUrl; });

    const imageMap = config.images || {};
    const imageKeys = ['cover', 'story', 'event', 'location', 'rsvp', 'wishes'];
    const imageSlides = $$('.story-slide');
    imageKeys.forEach((key, index) => {
      const url = imageMap[key];
      if (url && imageSlides[index]) imageSlides[index].style.backgroundImage = `url("${url.replace(/"/g, '')}")`;
    });
    document.title = `Wedding Stories — ${coupleName}`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function goTo(index) {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    current = next;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
      slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
    });
    navButtons.forEach((button, i) => button.classList.toggle('active', i === current));
    progressButtons.forEach((button, i) => {
      button.classList.toggle('done', i < current);
      button.classList.toggle('current', i === current);
      const fill = $('span', button);
      if (fill) fill.style.width = i <= current ? '100%' : '0%';
    });
    setText('storyCounter', `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`);
    setText('footerHint', current === 4 ? 'FILL IN YOUR RSVP' : current === 5 ? 'SEND YOUR WISHES' : 'TAP TO CONTINUE');
    $('#previousButton').disabled = current === 0;
    $('#nextButton').disabled = current === slides.length - 1;
    if (window.innerWidth <= 850) {
      const storyFrame = $('#storyFrame');
      if (storyFrame) storyFrame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function next() { goTo(current + 1); }
  function previous() { goTo(current - 1); }

  navButtons.forEach(button => button.addEventListener('click', () => goTo(Number(button.dataset.story))));
  progressButtons.forEach(button => button.addEventListener('click', () => goTo(Number(button.dataset.story))));
  $('#prevStory').addEventListener('click', previous);
  $('#nextStory').addEventListener('click', next);
  $('#previousButton').addEventListener('click', previous);
  $('#nextButton').addEventListener('click', next);
  $('#rsvpShortcut').addEventListener('click', () => goTo(4));
  $('#storyMenu').addEventListener('click', () => showToast('Geser atau gunakan tombol navigasi untuk menjelajahi undangan.'));

  $('#storyFrame').addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
  }, { passive: true });
  $('#storyFrame').addEventListener('touchend', event => {
    const dx = event.changedTouches[0].screenX - touchStartX;
    const dy = event.changedTouches[0].screenY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : previous();
  }, { passive: true });
  document.addEventListener('keydown', event => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight') next();
    if (event.key === 'ArrowLeft') previous();
  });

  $('#likeButton').addEventListener('click', event => {
    const button = event.currentTarget;
    button.classList.toggle('liked');
    button.textContent = button.classList.contains('liked') ? '♥' : '♡';
    showToast(button.classList.contains('liked') ? 'Terima kasih atas cinta dan doanya.' : 'Like dibatalkan.');
  });

  async function shareInvitation() {
    const shareData = { title: `Wedding of ${coupleName}`, text: `Dengan bahagia, kami mengundang Anda ke pernikahan ${coupleName}.`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Link undangan berhasil disalin.');
      } else showToast('Salin alamat website ini dari browser untuk membagikannya.');
    } catch (error) {
      if (error.name !== 'AbortError') showToast('Undangan siap dibagikan melalui link browser.');
    }
  }
  $('#shareButton').addEventListener('click', shareInvitation);
  $('#shareStoryButton').addEventListener('click', shareInvitation);

  function loadLocalList(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) { return []; }
  }
  function saveLocalList(key, items) {
    try { localStorage.setItem(key, JSON.stringify(items)); return true; } catch (_) { return false; }
  }
  async function postToEndpoint(endpoint, payload) {
    if (!endpoint) return null;
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error('Request failed');
      return await response.json().catch(() => ({}));
    } catch (_) { throw new Error('Data belum terkirim ke server. Periksa endpoint backend.'); }
  }

  $('#rsvpForm').addEventListener('submit', async eventObject => {
    eventObject.preventDefault();
    const form = eventObject.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = { ...data, couple: coupleName, submittedAt: new Date().toISOString() };
    const feedback = $('#rsvpFeedback');
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    feedback.textContent = 'Menyimpan konfirmasi…';
    try {
      await postToEndpoint(config.rsvpEndpoint, payload);
      if (!config.rsvpEndpoint) {
        const items = loadLocalList('wedding-demo-rsvp');
        items.unshift(payload);
        saveLocalList('wedding-demo-rsvp', items.slice(0, 100));
      }
      feedback.textContent = config.rsvpEndpoint ? 'Terima kasih! Konfirmasi Anda telah terkirim.' : 'Terima kasih! RSVP tersimpan pada browser ini (mode demo).';
      form.reset();
      showToast('Terima kasih sudah mengonfirmasi kehadiran.');
    } catch (error) {
      feedback.textContent = error.message;
    } finally { button.disabled = false; }
  });

  function renderWishes() {
    const list = $('#wishList');
    const items = loadLocalList('wedding-demo-wishes');
    list.innerHTML = '';
    items.slice(0, 3).forEach(item => {
      const article = document.createElement('article');
      article.className = 'wish-item';
      const name = document.createElement('strong');
      name.textContent = item.name;
      const message = document.createElement('p');
      message.textContent = item.message;
      article.append(name, message);
      list.append(article);
    });
  }
  $('#wishForm').addEventListener('submit', async eventObject => {
    eventObject.preventDefault();
    const form = eventObject.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = { ...data, couple: coupleName, submittedAt: new Date().toISOString() };
    const feedback = $('#wishFeedback');
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    feedback.textContent = 'Mengirim ucapan…';
    try {
      await postToEndpoint(config.wishesEndpoint, payload);
      if (!config.wishesEndpoint) {
        const items = loadLocalList('wedding-demo-wishes');
        items.unshift(payload);
        saveLocalList('wedding-demo-wishes', items.slice(0, 30));
      }
      feedback.textContent = config.wishesEndpoint ? 'Ucapan Anda berhasil dikirim. Terima kasih!' : 'Ucapan tersimpan di browser ini (mode demo).';
      form.reset();
      renderWishes();
    } catch (error) { feedback.textContent = error.message; }
    finally { button.disabled = false; }
  });

  function updateCountdown() {
    const target = new Date(event.dateTime || '2027-08-15T08:00:00+07:00').getTime();
    let diff = Math.max(0, target - Date.now());
    const day = Math.floor(diff / 86400000); diff -= day * 86400000;
    const hour = Math.floor(diff / 3600000); diff -= hour * 3600000;
    const minute = Math.floor(diff / 60000); diff -= minute * 60000;
    const second = Math.floor(diff / 1000);
    setText('days', String(day).padStart(3, '0'));
    setText('hours', String(hour).padStart(2, '0'));
    setText('minutes', String(minute).padStart(2, '0'));
    setText('seconds', String(second).padStart(2, '0'));
  }

  applyConfig();
  renderWishes();
  goTo(0);
  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
