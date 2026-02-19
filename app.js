/* ================================
   STROY NEXT NAV SYSTEM 2035
================================ */

const screen = document.getElementById("screen");
const tabs = document.querySelectorAll(".tab");

/* ================================
   VIEW TEMPLATES
================================ */

const views = {

  contacts: `
    <section class="view">
      <h2>Контакты</h2>
      <div class="card liquid-glass">
        Здесь будет список контактов сотрудников, подрядчиков и партнёров.
      </div>
    </section>
  `,

  chats: `
    <section class="view">
      <h2>Чаты</h2>
      <div class="card liquid-glass">
        Здесь будут личные чаты и группы по объектам.
      </div>
    </section>
  `,

  home: `
    <section class="view">
      <h2>Главная</h2>

      <div class="card liquid-glass" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div><b>В работе</b> — <span class="badge warn">12</span></div>
            <div><b>Выполнено</b> — <span class="badge ok">38</span></div>
            <div><b>Задержки</b> — <span class="badge danger">2</span></div>
          </div>
          <button class="iconBtn" aria-label="Уведомления">🔔</button>
        </div>
      </div>

      <div class="card liquid-glass">
        Мои заказы, тендеры и заявки будут здесь.
      </div>
    </section>
  `,

  tools: `
    <section class="view">
      <h2>Инструменты</h2>
      <div class="card liquid-glass">
        Калькулятор · Смета · КП · PDF генерация
      </div>
    </section>
  `,

  profile: `
    <section class="view">
      <h2>Профиль</h2>
      <div class="card liquid-glass">
        Данные компании, документы, настройки.
      </div>
    </section>
  `,
};


/* ================================
   RENDER FUNCTION
================================ */

function render(tabName) {

  // лёгкая анимация смены экрана
  screen.style.opacity = 0;
  screen.style.transform = "translateY(6px)";

  setTimeout(() => {
    screen.innerHTML = views[tabName] || `
      <div class="card liquid-glass">
        Экран не найден
      </div>
    `;

    screen.style.opacity = 1;
    screen.style.transform = "translateY(0)";
  }, 120);

  // сохраняем вкладку
  localStorage.setItem("sn_active_tab", tabName);
}


/* ================================
   TAB NAVIGATION
================================ */

tabs.forEach((btn) => {

  btn.addEventListener("click", () => {

    // убираем активность
    tabs.forEach((b) => b.classList.remove("active"));

    // добавляем текущей
    btn.classList.add("active");

    const tabName = btn.dataset.tab;

    render(tabName);
  });

});


/* ================================
   START SCREEN
================================ */

const savedTab = localStorage.getItem("sn_active_tab") || "home";

// активируем кнопку
tabs.forEach(btn => {
  if (btn.dataset.tab === savedTab) {
    btn.classList.add("active");
  }
});

// рендерим
render(savedTab);