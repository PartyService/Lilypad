(() => {
  const screens = [
    {
      title: 'Початковий екран',
      kicker: '01 · Старт',
      description: 'Огляд повторює структуру екранів Unity, але не завантажує відео чи дані рівня.',
      view: `
        <div class="stage-welcome">
          <div class="orbit orbit--one"></div>
          <div class="orbit orbit--two"></div>
          <div class="welcome-logo">LILYPAD</div>
          <p>ТАНЦЮЙ У СВОЄМУ РИТМІ</p>
          <span class="stage-hint">Почніть огляд кнопкою «Далі»</span>
        </div>`
    },
    {
      title: 'Підключення гравців',
      kicker: '02 · Кімната',
      description: 'У Unity після титульного екрана відкривається кімната підключення. Тут показані її чотири слоти без мережевого з’єднання.',
      view: `
        <div class="stage-connection">
          <div class="room-code"><span>КОД КІМНАТИ</span><strong>— — — —</strong><small>Демо-перегляд · підключення вимкнене</small></div>
          <div class="player-slots">
            <div class="player-slot"><i class="avatar avatar--cyan">1</i><span>Гравець 1</span><small>Очікування</small></div>
            <div class="player-slot"><i class="avatar avatar--pink">2</i><span>Гравець 2</span><small>Очікування</small></div>
            <div class="player-slot"><i class="avatar avatar--yellow">3</i><span>Гравець 3</span><small>Очікування</small></div>
            <div class="player-slot"><i class="avatar avatar--violet">4</i><span>Гравець 4</span><small>Очікування</small></div>
          </div>
          <span class="stage-hint">Мережеві дії доступні лише в оригінальній грі</span>
        </div>`
    },
    {
      title: 'Вибір карти',
      kicker: '03 · Пісня',
      description: 'Unity читає список карт, обкладинки й опис пісні з папки Maps. Картки нижче — макет екрана, а не доступні треки.',
      showMapsNotice: true,
      showLaunch: true,
      view: `
        <div class="stage-map">
          <div class="map-art" aria-hidden="true"><span>MAP</span><i></i><b></b></div>
          <div class="map-details">
            <span class="stage-label">ПРИКЛАД · НЕ ЗАВАНТАЖЕНО</span>
            <h2>Карта недоступна</h2>
            <p>Без локальних файлів немає плейлиста, обкладинки чи попереднього перегляду.</p>
            <div class="difficulty"><span>СКЛАДНІСТЬ</span><b>— — —</b></div>
          </div>
          <div class="map-carousel" aria-hidden="true"><i></i><i class="active"></i><i></i><i></i></div>
        </div>`
    },
    {
      title: 'Вибір тренера',
      kicker: '04 · Персонаж',
      description: 'Після вибору карти Unity відкриває вибір тренера. У справжній грі доступна кількість тренерів береться з даних пісні.',
      view: `
        <div class="stage-coaches">
          <div class="coach-card coach-card--active"><span class="coach-figure coach-figure--cyan"></span><strong>Тренер 1</strong><small>Макет</small></div>
          <div class="coach-card"><span class="coach-figure coach-figure--pink"></span><strong>Тренер 2</strong><small>Макет</small></div>
          <div class="coach-card"><span class="coach-figure coach-figure--yellow"></span><strong>Тренер 3</strong><small>Макет</small></div>
          <div class="coach-card"><span class="coach-figure coach-figure--violet"></span><strong>Тренер 4</strong><small>Макет</small></div>
          <p class="stage-hint">Персонажі тут — нейтральні фігури, не оригінальна графіка</p>
        </div>`
    },
    {
      title: 'Ігровий інтерфейс',
      kicker: '05 · HUD',
      description: 'У Unity цей екран показує відео, підказки рухів, текст пісні та рахунок. Тут видно лише розташування елементів — рівень не відтворюється.',
      showMapsNotice: true,
      showLaunch: true,
      view: `
        <div class="stage-hud">
          <div class="hud-top"><span>РІВЕНЬ НЕ ЗАВАНТАЖЕНО</span><span>00:00</span></div>
          <div class="hud-empty"><div class="play-mark" aria-hidden="true">Ⅱ</div><p>Відео рівня відсутнє</p><small>Це макет HUD, а не геймплей</small></div>
          <div class="hud-lyrics">Текст пісні з’являється тут</div>
          <div class="hud-bottom"><span class="beat-track"><i></i></span><span class="hud-score">Рахунок <b>—</b></span></div>
        </div>`
    },
    {
      title: 'Підсумок',
      kicker: '06 · Фініш',
      description: 'Після реального рівня Unity показує бали підключених гравців і повертає до вибору карти. Оскільки гра не запускалась, тут немає результатів.',
      view: `
        <div class="stage-recap">
          <div class="recap-stars" aria-hidden="true">☆ ☆ ☆</div>
          <span class="stage-label">РЕЗУЛЬТАТІВ НЕМАЄ</span>
          <h2>Рівень не відтворювався</h2>
          <div class="recap-scores">
            <div><i class="avatar avatar--cyan">1</i><span>Гравець 1</span><strong>—</strong></div>
            <div><i class="avatar avatar--pink">2</i><span>Гравець 2</span><strong>—</strong></div>
          </div>
          <span class="stage-hint">Огляд можна почати спочатку</span>
        </div>`
    }
  ];

  const preview = document.getElementById('interface-preview');
  if (!preview) return;

  const elements = {
    count: document.getElementById('preview-count'),
    progress: document.getElementById('preview-progress-fill'),
    steps: document.getElementById('preview-steps'),
    kicker: document.getElementById('preview-kicker'),
    title: document.getElementById('preview-title'),
    description: document.getElementById('preview-description'),
    stage: document.getElementById('preview-stage'),
    mapsNotice: document.getElementById('maps-notice'),
    back: document.getElementById('preview-back'),
    next: document.getElementById('preview-next'),
    launch: document.getElementById('preview-launch')
  };

  let currentScreen = 0;

  function renderScreen(index, moveFocus = true) {
    currentScreen = (index + screens.length) % screens.length;
    const screen = screens[currentScreen];

    elements.count.textContent = `${String(currentScreen + 1).padStart(2, '0')} / ${String(screens.length).padStart(2, '0')}`;
    elements.progress.style.width = `${((currentScreen + 1) / screens.length) * 100}%`;
    elements.kicker.textContent = screen.kicker;
    elements.title.textContent = screen.title;
    elements.description.textContent = screen.description;
    elements.stage.innerHTML = screen.view;
    elements.mapsNotice.hidden = !screen.showMapsNotice;
    elements.launch.hidden = !screen.showLaunch;
    elements.back.disabled = currentScreen === 0;
    elements.next.textContent = currentScreen === screens.length - 1 ? 'Почати спочатку' : 'Далі';
    elements.steps.querySelectorAll('button').forEach((button, buttonIndex) => {
      button.setAttribute('aria-current', buttonIndex === currentScreen ? 'step' : 'false');
    });

    if (moveFocus) elements.title.focus();
  }

  screens.forEach((screen, index) => {
    const button = document.createElement('button');
    button.className = 'preview-step';
    button.type = 'button';
    button.textContent = `${String(index + 1).padStart(2, '0')} ${screen.title}`;
    button.setAttribute('aria-label', `Перейти до екрана: ${screen.title}`);
    button.addEventListener('click', () => renderScreen(index));
    elements.steps.appendChild(button);
  });

  elements.back.addEventListener('click', () => renderScreen(currentScreen - 1));
  elements.next.addEventListener('click', () => renderScreen(currentScreen + 1));
  renderScreen(0, false);
})();
