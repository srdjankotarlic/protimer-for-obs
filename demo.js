(() => {
  const get = id => document.getElementById(id);
  const release = window.proTimerLaunch || {};
  for (const name of ['mac', 'windows', 'pending']) {
    if (release[name]) get(name).textContent = release[name];
  }
  for (const [url, label] of [[release.gumroad, 'Gumroad'], [release.itch, 'itch.io']]) {
    if (!url || !url.startsWith('https://')) continue;
    const link = document.createElement('a');
    link.href = url;
    link.className = 'button';
    link.textContent = 'Get it on ' + label + ' ↗';
    get('stores').append(link);
  }
  if (get('stores').childElementCount) {
    get('pending').hidden = true;
    get('release').textContent = 'Before you buy';
    document.querySelectorAll('[data-action]').forEach(node => node.textContent = 'Get ProTimer');
  }
  get('watch').addEventListener('click', event => {
    event.preventDefault();
    const player = get('promo');
    player.scrollIntoView({ block: 'center' });
    player.focus({ preventScroll: true });
    player.play().catch(() => {}); // Native controls stay available.
  });

  // Standalone web preview. No connection to OBS, the user's settings or their timers.
  const targets = [...document.querySelectorAll('[data-timer]')];
  const [start, reset, add, digits, status] = ['start', 'reset', 'add', 'digits', 'status'].map(get);
  let selected = 0;
  const timers = [
    { initial: 600000, value: 600000, started: null },
    { initial: 0, value: 0, started: null },
  ];
  const pad = n => String(n).padStart(2, '0');
  const current = (i, now) => {
    const timer = timers[i];
    const elapsed = timer.started === null ? 0 : now - timer.started;
    return timer.value + (i === 0 ? -elapsed : elapsed);
  };
  function render() {
    const now = performance.now();
    const timer = timers[selected];
    const running = timer?.started != null;
    const remaining = Math.max(0, current(0, now));
    if (remaining === 0) {
      timers[0].value = 0;
      timers[0].started = null;
    }
    const seconds = selected === 0 ? Math.ceil(remaining / 1000) : Math.floor(current(1, now) / 1000);
    const ended = selected === 0 && !remaining;
    let value, label, progress;
    if (timer) {
      value = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
      label = ended ? 'Time up' : running ? 'Running' : timer.value === timer.initial ? 'Ready' : 'Paused';
      progress = selected === 0 ? remaining / timer.initial : (seconds % 60) / 60;
    } else {
      const local = new Date();
      value = [local.getHours(), local.getMinutes(), local.getSeconds()].map(pad).join(':');
      label = 'Local time';
      progress = local.getSeconds() / 60;
    }
    if (digits.textContent !== value) digits.textContent = value;
    digits.classList.toggle('long', value.length > 5);
    const indicator = 'T' + (selected + 1) + ' · ' + label;
    if (status.textContent !== indicator) status.textContent = indicator;
    const button = !timer ? 'Clock' : ended ? 'Restart' : running ? 'Pause' : label === 'Paused' ? 'Resume' : 'Start';
    if (start.textContent !== button) start.textContent = button;
    start.disabled = reset.disabled = !timer;
    add.disabled = selected !== 0 || timers[0].initial >= 5994000;
    targets.forEach((el, i) => {
      el.setAttribute('aria-pressed', String(i === selected));
      el.classList.toggle('running', timers[i]?.started != null);
    });
    const display = digits.parentElement;
    display.style.setProperty('--value', (progress * 100).toFixed(1) + '%');
    display.style.setProperty('--digit', selected !== 0 || seconds > 120 ? 'var(--ink)' : seconds > 60 ? '#ffcc4f' : '#ff674e');
  }
  for (const target of targets) target.addEventListener('click', () => {
    selected = Number(target.dataset.timer);
    render();
  });
  start.addEventListener('click', () => {
    const timer = timers[selected];
    if (!timer) return;
    const now = performance.now();
    if (timer.started === null) {
      if (selected === 0 && !timer.value) timer.value = timer.initial;
      timer.started = now;
    } else {
      timer.value = Math.max(0, current(selected, now));
      timer.started = null;
    }
    render();
  });
  reset.addEventListener('click', () => {
    const timer = timers[selected];
    if (!timer) return;
    timer.started = null;
    timer.value = timer.initial;
    render();
  });
  add.addEventListener('click', () => {
    if (selected !== 0) return;
    timers[0].value += 60000;
    timers[0].initial += 60000;
    render();
  });
  document.querySelector('.sim').hidden = false;
  render();
  setInterval(render, 200);
})();
