const content = window.SITE_CONTENT;
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
const priceText = service => !service || service.price === null ? 'Уточнить' : (service.priceLabel || `${service.fromPrice ? 'от ' : ''}${money(service.price)}`);
const serviceById = id => content.services.find(service => service.id === id);
const icons = {
 engine: '<path d="M12 22h9l5-7h20v9h8v20h-8v7H21l-8-9H7V28h5zM29 15V8m-8 0h16M6 24v22m40-17h8"/>',
 gear: '<path d="M32 8v16m0 16v16M8 32h16m16 0h16M15 15l11 11m14 14 9 9M49 15 38 26M15 49l11-11"/><circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="4"/>',
 coolant: '<path d="M32 7S14 28 14 40a18 18 0 0 0 36 0C50 28 32 7 32 7Z"/><path d="M23 40a9 9 0 0 0 9 9M17 34h30"/>',
 scan: '<rect x="12" y="8" width="40" height="39" rx="5"/><path d="M21 57h22M32 47v10M19 30h7l4-12 6 20 4-8h6"/>',
 suspension: '<path d="M24 7h16M32 7v10M21 20l22 5-22 7 22 7-22 7 22 5M32 51v6M24 57h16"/>',
 brakes: '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="8"/><path d="M48 13h9v25H45V20zM19 22l2 2M16 34l3-1M24 46l1-3M36 48l-1-3"/>',
 tire: '<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="4"/><path d="M32 18v10m14 4H36m-4 14V36m-14-4h10"/>',
 climate: '<path d="M32 7v50M10 19l44 26M10 45l44-26M25 11l7 6 7-6M25 53l7-6 7 6M11 27l9-2-2-9M46 48l-2-9 9-2M11 37l9 2-2 9M46 16l-2 9 9 2"/>',
 steering: '<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="6"/><path d="m10 24 16 5m12 0 16-5M32 38v18M9 24h46"/>'
};
document.querySelector('#service-grid').innerHTML = content.categories.slice(0, 9).map(category => {
 const service = serviceById(category.featured);
 return `<article class="service-card"><div class="service-top"><span>${category.title}</span><svg viewBox="0 0 64 64" aria-hidden="true">${icons[category.icon]}</svg></div><h3>${category.title}</h3><p>${category.description}</p><div class="service-bottom"><div><strong>${priceText(service)}</strong><small>${service.price === null ? 'стоимость у мастера' : service.sourceLabel + ' · цена позиции'}</small></div><button class="round-button" data-service="${service.id}" aria-label="Выбрать: ${category.title}">+</button></div></article>`;
}).join('');
document.querySelector('#review-grid').innerHTML = content.reviews.map(review => `<article class="review-card"><span class="review-stars">Из отзывов в 2ГИС</span><p>${review.text}</p><div class="review-author"><span class="avatar">${review.initials}</span><span><b>${review.name}</b><small>Кратко по отзыву из 2ГИС</small></span><a href="${content.gis}/tab/reviews" target="_blank" rel="noopener" aria-label="Читать отзывы в 2ГИС">2ГИС</a></div></article>`).join('');

const serviceSelect = document.querySelector('#plan-service');
serviceSelect.innerHTML = content.categories.map(category => `<optgroup label="${category.title}">${content.services.filter(service => service.category === category.id).map(service => `<option value="${service.id}">${service.detail} — ${priceText(service)}</option>`).join('')}</optgroup>`).join('');
serviceSelect.value = 'scan';
const updatePrice = () => document.querySelector('#plan-price').textContent = priceText(serviceById(serviceSelect.value));
serviceSelect.addEventListener('change', updatePrice);
updatePrice();

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню'); document.querySelector('#navigation').classList.toggle('open', open); });
document.querySelectorAll('#navigation a').forEach(link => link.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Открыть меню'); document.querySelector('#navigation').classList.remove('open'); }));

const dialog = document.querySelector('#booking-dialog');
const appointment = document.querySelector('#appointment-dialog');
let request = '';
let problem = '';
document.querySelector('#planner-form').addEventListener('submit', event => {
 event.preventDefault();
 const service = serviceById(serviceSelect.value);
 const car = document.querySelector('#plan-car').value.trim();
 request = `Здравствуйте! Интересует услуга: ${service.detail}.${car ? '\nАвтомобиль: ' + car + '.' : ''}${problem ? '\nЗадача: ' + problem : ''}\n${service.price === null ? 'Стоимость прошу уточнить.' : 'Опубликованная цена: ' + priceText(service) + '. Источник: ' + service.sourceLabel + '.'}\nПодскажите, пожалуйста, актуальную стоимость с запчастями и расходниками и доступное время для записи.`;
 document.querySelector('#request-preview').textContent = request;
 document.querySelector('#copy-status').textContent = '';
 document.querySelector('#copy-request').textContent = 'Скопировать запрос';
 dialog.showModal();
});
document.querySelector('#booking-dialog .dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('[data-close-appointment]').addEventListener('click', () => appointment.close());
for (const modal of [dialog, appointment]) modal.addEventListener('click', event => {
 if (event.target !== modal) return;
 const rect = modal.getBoundingClientRect();
 if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});
document.querySelector('#copy-request').addEventListener('click', async () => {
 try { await navigator.clipboard.writeText(request); document.querySelector('#copy-request').textContent = 'Запрос скопирован'; document.querySelector('#copy-status').textContent = 'Теперь его можно отправить сервису.'; }
 catch { const range = document.createRange(); range.selectNodeContents(document.querySelector('#request-preview')); const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range); document.querySelector('#copy-status').textContent = 'Текст выделен. Нажмите Ctrl+C или скопируйте через меню устройства.'; }
});

document.querySelector('#appointment-services').innerHTML = content.categories.map(category => {
 const services = content.services.filter(service => service.category === category.id);
 return `<details class="price-category" data-category="${category.id}"><summary>${category.title}<span>${services.length}</span></summary><div class="category-options">${services.map(service => `<label class="appointment-option" data-search="${(category.title + ' ' + service.detail).toLocaleLowerCase('ru-RU')}"><input type="radio" name="appointment-service" value="${service.id}" ${service.id === 'scan' ? 'checked' : ''} required><span>${service.detail}<small>${service.sourceLabel}</small></span><strong>${priceText(service)}</strong></label>`).join('')}</div></details>`;
}).join('');
const appointmentSelection = () => document.querySelector('input[name="appointment-service"]:checked').value;
function updateAppointment() {
 const service = serviceById(appointmentSelection());
 document.querySelector('#appointment-price').textContent = priceText(service);
 document.querySelector('#chosen-service').textContent = service.detail;
}
function filterServices() {
 const query = document.querySelector('#service-search').value.trim().toLocaleLowerCase('ru-RU').replaceAll('ё', 'е');
 let matches = 0;
 document.querySelectorAll('.price-category').forEach(category => {
  let visible = 0;
  category.querySelectorAll('.appointment-option').forEach(option => {
   const match = option.dataset.search.replaceAll('ё', 'е').includes(query);
   option.hidden = !match;
   if (match) visible++;
  });
  category.hidden = visible === 0;
  if (query) category.open = visible > 0;
  else category.open = category.dataset.category === serviceById(appointmentSelection()).category;
  matches += visible;
 });
 document.querySelector('#search-empty').hidden = matches > 0;
}
function openAppointment(id) {
 const radio = document.querySelector(`input[name="appointment-service"][value="${id}"]`);
 if (radio) radio.checked = true;
 document.querySelector('#appointment-car').value = document.querySelector('#plan-car').value;
 document.querySelector('#service-search').value = '';
 filterServices(); updateAppointment(); appointment.showModal(); appointment.scrollTop = 0;
}
document.querySelector('#service-search').addEventListener('input', filterServices);
document.querySelector('#appointment-services').addEventListener('change', updateAppointment);
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => openAppointment(button.dataset.service)));
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => openAppointment(serviceSelect.value)));
document.querySelector('#appointment-form').addEventListener('submit', event => {
 event.preventDefault(); serviceSelect.value = appointmentSelection();
 document.querySelector('#plan-car').value = document.querySelector('#appointment-car').value;
 problem = document.querySelector('#appointment-problem').value.trim();
 updatePrice(); appointment.close(); document.querySelector('#planner-form').requestSubmit();
});
document.querySelector('.top-button').addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));

// Keep the hit area steady: only a small tilt follows the pointer inside it.
const buttonMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
// The explorer is an interactive catalogue: it never simulates a diagnosis.
const carStage = document.querySelector('.car-stage');
let exploredCategory = 'engine';
function exploreSystem(id) {
 const category = content.categories.find(item => item.id === id);
 if (!category) { exploredCategory = id; carStage.dataset.active = id; document.querySelectorAll('[data-explore]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.explore === id))); document.querySelector('#explorer-name').textContent = 'Уточните у мастера'; document.querySelector('#explorer-description').textContent = 'В карточке нет отдельного опубликованного направления для этой системы.'; document.querySelector('#explorer-work').textContent = ''; document.querySelector('#explorer-price').textContent = 'По запросу'; document.querySelector('#explorer-source').textContent = 'Свяжитесь с сервисом по телефону'; return; }
 const service = serviceById(category.featured);
 exploredCategory = id;
 carStage.dataset.active = id;
 document.querySelectorAll('[data-explore]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.explore === id)));
 document.querySelector('#explorer-name').textContent = category.title;
 document.querySelector('#explorer-description').textContent = category.description;
 document.querySelector('#explorer-work').textContent = service.detail;
 document.querySelector('#explorer-price').textContent = priceText(service);
 document.querySelector('#explorer-source').textContent = service.price === null ? 'Стоимость уточните у мастера' : `${service.sourceLabel} · опубликованная цена позиции`;
}
document.querySelectorAll('[data-explore]').forEach(button => button.addEventListener('click', () => exploreSystem(button.dataset.explore)));
document.querySelector('#explorer-book').addEventListener('click', () => {
 const category = content.categories.find(item => item.id === exploredCategory);
 openAppointment(category ? category.featured : content.services[0].id);
});
exploreSystem('engine');
document.querySelectorAll('.button').forEach(button => {
 let bounds;
 let frame = 0;
 let pointer;
 const update = () => {
  frame = 0;
  if (!bounds || !pointer || !buttonMotion.matches) return;
  const x = Math.max(0, Math.min(bounds.width, pointer.x - bounds.left));
  const y = Math.max(0, Math.min(bounds.height, pointer.y - bounds.top));
  const dx = x / bounds.width - .5;
  const dy = y / bounds.height - .5;
  button.style.setProperty('--cursor-x', `${x}px`);
  button.style.setProperty('--cursor-y', `${y}px`);
  button.style.setProperty('--tilt-x', `${-dy * 14}deg`);
  button.style.setProperty('--tilt-y', `${dx * 12}deg`);
  button.style.setProperty('--move-x', `${dx * 6}px`);
  button.style.setProperty('--move-y', `${dy * 4}px`);
 };
 button.addEventListener('pointerenter', event => {
  if (!buttonMotion.matches || event.pointerType === 'touch') return;
  bounds = button.getBoundingClientRect();
  pointer = {x: event.clientX, y: event.clientY};
  update();
 });
 button.addEventListener('pointermove', event => {
  if (!buttonMotion.matches || event.pointerType === 'touch') return;
  pointer = {x: event.clientX, y: event.clientY};
  if (!frame) frame = requestAnimationFrame(update);
 });
 const reset = () => {
  cancelAnimationFrame(frame); frame = 0; bounds = null; pointer = null;
  ['--tilt-x','--tilt-y','--move-x','--move-y'].forEach(property => button.style.removeProperty(property));
 };
 button.addEventListener('pointerleave', reset);
 button.addEventListener('pointercancel', reset);
 button.addEventListener('blur', reset);
 buttonMotion.addEventListener('change', reset);
});

document.querySelectorAll('.service-card').forEach(card => {
 let bounds;
 let frame = 0;
 let pointer;
 const update = () => {
  frame = 0;
  if (!bounds || !pointer || !buttonMotion.matches) return;
  const x = Math.max(0, Math.min(bounds.width, pointer.x - bounds.left));
  const y = Math.max(0, Math.min(bounds.height, pointer.y - bounds.top));
  card.style.setProperty('--card-x', `${x}px`);
  card.style.setProperty('--card-y', `${y}px`);
  card.style.setProperty('--card-tilt-x', `${-(y / bounds.height - .5) * 7}deg`);
  card.style.setProperty('--card-tilt-y', `${(x / bounds.width - .5) * 7}deg`);
 };
 card.addEventListener('pointerenter', event => {
  if (!buttonMotion.matches || event.pointerType === 'touch') return;
  bounds = card.getBoundingClientRect();
  pointer = {x: event.clientX, y: event.clientY}; update();
 });
 card.addEventListener('pointermove', event => {
  if (!buttonMotion.matches || event.pointerType === 'touch') return;
  pointer = {x: event.clientX, y: event.clientY};
  if (!frame) frame = requestAnimationFrame(update);
 });
 const reset = () => {
  cancelAnimationFrame(frame); frame = 0; bounds = null; pointer = null;
  ['--card-tilt-x', '--card-tilt-y'].forEach(property => card.style.removeProperty(property));
 };
 card.addEventListener('pointerleave', reset);
 card.addEventListener('pointercancel', reset);
 buttonMotion.addEventListener('change', reset);
});

document.querySelector("#review-grid").innerHTML = "<article class=\"review-card\"><h3>Отзывы клиентов</h3><p>Читайте впечатления клиентов и ответы компании.</p><a href=\"https://2gis.ru/kaliningrad/firm/70000001053559027/tab/reviews\" target=\"_blank\" rel=\"noopener\">Открыть в 2ГИС</a></article><article class=\"review-card\"><h3>Фотографии сервиса</h3><p>Посмотрите галерею компании и фотографии посетителей.</p><a href=\"https://2gis.ru/kaliningrad/gallery/firm/70000001053559027\" target=\"_blank\" rel=\"noopener\">Открыть в 2ГИС</a></article><article class=\"review-card\"><h3>Услуги и особенности</h3><p>Проверьте направления работы, марки автомобилей и способы оплаты.</p><a href=\"https://2gis.ru/kaliningrad/firm/70000001053559027/tab/info\" target=\"_blank\" rel=\"noopener\">Открыть в 2ГИС</a></article>";
