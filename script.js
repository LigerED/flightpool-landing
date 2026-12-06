document.addEventListener('DOMContentLoaded', () => {
  // 1. Развёртывающееся окно «Поиск авиабилетов»
  const searchWidget = document.getElementById('searchWidget');
  const searchToggle = document.getElementById('searchToggle');

  if (searchWidget && searchToggle) {
    searchToggle.addEventListener('click', () => {
      const isOpen = searchWidget.classList.toggle('is-open');
      searchToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Мобильное бургер-меню
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      mainNav.classList.toggle('is-active');
    });

    // Закрывать меню при клике на ссылку
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-active');
      });
    });
  }

  // 3. Подстановка города при клике на карточку «Популярные направления»
  const destinationCards = document.querySelectorAll('.dest-card');
  const cityFromInput = document.getElementById('cityFrom');
  const cityToInput = document.getElementById('cityTo');

  destinationCards.forEach((card) => {
    card.addEventListener('click', () => {
      const routeText = card.querySelector('.dest-card__badge span')?.textContent || '';
      const parts = routeText.split('-').map((s) => s.trim());

      if (parts.length >= 2 && cityFromInput && cityToInput) {
        cityFromInput.value = parts[0];
        // Учитываем «Санкт-Петербург», где есть дефис
        cityToInput.value = parts.slice(1).join('-');
      }

      // Раскрываем окно поиска и плавно прокручиваем к нему
      if (searchWidget && !searchWidget.classList.contains('is-open')) {
        searchWidget.classList.add('is-open');
        searchToggle?.setAttribute('aria-expanded', 'true');
      }

      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 4. Демо-обработка отправки формы поиска билетов
  const flightSearchForm = document.getElementById('flightSearchForm');
  if (flightSearchForm) {
    flightSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const from = cityFromInput.value.trim();
      const to = cityToInput.value.trim();
      const passengers = document.getElementById('passengers').value;
      const date = document.getElementById('flightDate').value;

      alert(`Ищем рейсы:\nМаршрут: ${from} → ${to}\nДата: ${date}\nПассажиров: ${passengers}`);
    });
  }

  // 5. Демо-обработка подписки на акции
  const subscribeForm = document.getElementById('subscribeForm');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = subscribeForm.querySelector('input');
      alert(`Спасибо! Подписка оформлена на адрес: ${input.value}`);
      input.value = '';
    });
  }
});