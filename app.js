// Shared controls and icons for the five pages
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const findPlace = id => places.find(place => place.id === id);

const icons = {
  heart: '<path d="M20.7 5.9a5.5 5.5 0 0 0-7.8 0L12 7l-1-1.1A5.5 5.5 0 0 0 3.3 14L12 22l8.7-8a5.6 5.6 0 0 0 0-8.1Z"/>',
  compass: '<circle cx="12" cy="12" r="9.5"/><path d="m16.6 7.4-2.7 6.5-6.5 2.7 2.7-6.5z"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  pin: '<path d="M19.5 10c0 5.5-7.5 12-7.5 12s-7.5-6.5-7.5-12a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  waves: '<path d="M2 6q3 3 6 0t6 0 8 0M2 12q3 3 6 0t6 0 8 0M2 18q3 3 6 0t6 0 8 0"/>',
  landmark: '<path d="m2 8 10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20"/>',
  leaf: '<path d="M5 18C-1 5 13 7 21 2c0 12-2 21-16 16Zm-2 3 12-11"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>'
};

function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}
all('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const menu = one('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.innerHTML = icon(open ? 'close' : 'menu');
  one('#nav').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (one('#nav.open') && !event.composedPath().includes(one('header'))) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && one('#nav.open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// On the home page the visitor can change scenes without a timer.
if (one('.hero')) {
  const scenes = ['palolem', 'fontainhas', 'dudhsagar'];
  const controls = all('.slides button');
  let current = 0;
  function showScene(index) {
    current = (index + scenes.length) % scenes.length;
    const place = findPlace(scenes[current]);
    all('.hero-photo').forEach((image, i) => {
      image.classList.toggle('active', current === i);
      image.setAttribute('aria-hidden', String(current !== i));
      image.alt = current === i ? place.alt : '';
      controls[i].setAttribute('aria-pressed', String(current === i));
    });
    one('.caption').dataset.place = place.id;
    one('#scene-name').textContent = place.name + ', ' + place.area;
  }
  controls.forEach((control, i) => control.onclick = () => showScene(i));
  one('.next').onclick = () => showScene(current + 1);
  one('.prev').onclick = () => showScene(current - 1);
}

let toastTimer;
function notify(message) {
  const toast = one('.toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}

// Use one storage key so that all five HTML pages can share a saved trip.
const key = 'goa-trails.stops.v1';
let localMode = location.protocol === 'file:';
function readTrip() {
  let ids;
  try {
    ids = JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    localMode = true;
    ids = [];
  }
  const selected = new URLSearchParams(location.search).get('stops');
  if (selected !== null && localMode) ids = selected.split(',');
  return Array.isArray(ids) ? [...new Set(ids.filter(findPlace))] : [];
}

let trip = readTrip();
function storeTrip() {
  try {
    localStorage.setItem(key, JSON.stringify(trip));
  } catch {
    localMode = true;
  }
  // Some browsers isolate local files. Carry the IDs between their links as well.
  if (localMode) {
    const url = new URL(location.href);
    url.searchParams.set('stops', trip.join(','));
    try { history.replaceState(null, '', url); } catch {}
  }
  updateTrip();
}

function mapLink(place) {
  return 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(place.name + ', ' + place.area + ', Goa, India');
}

function heart(place) {
  return `<button class="heart round" data-save="${place.id}" aria-label="Save ${place.name}">${icon('heart')}</button>`;
}

// Category and search filters
let category = 'All';
function clean(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function displayPlaces() {
  const search = clean(one('#search')?.value.trim() || '');
  const results = places.filter(place => {
    const text = clean([place.name, place.area, place.type, place.highlight].join(' '));
    return (category === 'All' || category === place.type) && text.includes(search);
  });
  if (one('#total')) one('#total').textContent = results.length + (results.length === 1 ? ' place' : ' places');
  const shown = one('.hero') ? results.slice(0, 4) : results;
  one('#cards').innerHTML = shown.map(place => `
    <article class="place-card">
      <button class="picture" data-place="${place.id}">
        <img src="${place.id}.webp" alt="" loading="lazy">
        <span class="card-text">
          <span class="place-name">${place.name}</span>
          <span class="location">${icon('pin')}${place.area}</span>
        </span>
      </button>
      ${heart(place)}
    </article>`).join('') || `<div class="empty"><h2>No matches</h2><p>Try another area or clear the filters.</p>
      <button id="clear" class="pill dark">Clear filters</button></div>`;
  if (one('#clear')) one('#clear').onclick = () => {
    one('#search').value = '';
    one('[data-filter="All"]').click();
    one('#search').focus();
  };
  updateButtons();
}
all('[data-filter]').forEach(filter => {
  filter.onclick = () => {
    category = filter.dataset.filter;
    all('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
    displayPlaces();
  };
});
if (one('#search')) one('#search').addEventListener('input', displayPlaces);

// Every place opens the same accessible dialog, regardless of the current page.
const modal = one('dialog');
function openPlace(place) {
  one('#detail').innerHTML = `
    <img src="${place.id}.webp" alt="${place.alt}">
    <div class="detail-copy">
      <div class="location">${icon('pin')}${place.area} · ${place.type}</div>
      <h2 id="place-title">${place.name}</h2>
      <p>${place.description}</p>
      <dl>
        <div><dt>Known for</dt><dd>${place.highlight}</dd></div>
        <div><dt>Suggested time</dt><dd>${place.time}</dd></div>
      </dl>
      <p>${place.tip}</p>
      <div class="actions">
        <button class="pill dark" data-save="${place.id}"></button>
        <a class="pill outline" href="${mapLink(place)}" target="_blank" rel="noopener">${icon('pin')}Open map</a>
      </div>
    </div>`;
  updateButtons();
  modal.showModal();
  modal.scrollTop = 0;
}
one('.dismiss').onclick = () => modal.close();
modal.onclick = event => { if (event.target === modal) modal.close(); };

document.addEventListener('click', event => {
  const open = event.target.closest('[data-place]');
  const save = event.target.closest('[data-save]');
  if (open) openPlace(findPlace(open.dataset.place));
  if (save) {
    const id = save.dataset.save;
    const remove = trip.includes(id);
    trip = remove ? trip.filter(item => item !== id) : [...trip, id];
    storeTrip();
    if (!modal.open) notify(remove ? 'Removed from My Trip' : 'Saved to My Trip');
  }
});

// Itineraries
let lengthInDays = 1;
function routeIds() {
  return days.slice(0, lengthInDays).flatMap(day => day.stops.map(stop => stop[0]));
}
function renderRoute() {
  one('#route').innerHTML = days.slice(0, lengthInDays).map((day, index) => `
    <section class="day">
      <div class="day-intro">
        <div class="eyebrow">Day ${index + 1}</div>
        <h2>${day.name}</h2>
      </div>
      <div class="stops">${day.stops.map(([id, time, description]) => {
        const place = findPlace(id);
        return `<article class="stop">
          <img src="${id}.webp" alt="${place.alt}">
          <div>
            <div class="time">${time}</div>
            <h3><button data-place="${id}">${place.name}</button></h3>
            <p>${description}</p>
          </div>
          ${heart(place)}
        </article>`;
      }).join('')}</div>
    </section>`).join('');
  updateButtons();
}
if (one('#route')) {
  all('[data-days]').forEach(tab => tab.onclick = () => {
    lengthInDays = Number(tab.dataset.days);
    all('[data-days]').forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
    renderRoute();
  });
  one('#save-route').onclick = () => {
    const originalCount = trip.length;
    trip = [...new Set([...trip, ...routeIds()])];
    storeTrip();
    const added = trip.length - originalCount;
    notify(added + (added === 1 ? ' stop added to My Trip' : ' stops added to My Trip'));
  };
  renderRoute();
}

// Personal trip page
function displayTrip() {
  one('#download').hidden = !trip.length;
  one('#trip-note').textContent = localMode ? 'Download your plan to keep an offline copy.' :
    'Saved in this browser. Download your plan to keep an offline copy.';
  one('#saved').innerHTML = trip.length ? `
    <div class="section-head">
      <h2>${trip.length} ${trip.length === 1 ? 'stop' : 'stops'}</h2>
      <a class="pill outline" href="destinations.html">Add places</a>
    </div>
    <ol class="trip-list">${trip.map((id, i) => {
      const place = findPlace(id);
      return `<li>
        <img src="${id}.webp" alt="">
        <div>
          <h3><button data-place="${id}">${place.name}</button></h3>
          <span class="location">${icon('pin')}${place.area} · ${place.time}</span>
        </div>
        <div class="actions">
          <button class="round" data-index="${i}" data-move="-1" aria-label="Move ${place.name} up" ${i === 0 ? 'disabled' : ''}>${icon('up')}</button>
          <button class="round" data-index="${i}" data-move="1" aria-label="Move ${place.name} down" ${i === trip.length - 1 ? 'disabled' : ''}>${icon('down')}</button>
          ${heart(place)}
        </div>
      </li>`;
    }).join('')}</ol>` : `
    <section class="empty">
      ${icon('heart')}
      <h2>Where will you go first?</h2>
      <p>Tap a heart on any destination to add it here.</p>
      <a href="destinations.html" class="pill dark">Explore destinations</a>
    </section>`;
  all('[data-move]').forEach(button => button.onclick = () => {
    const from = Number(button.dataset.index);
    const to = from + Number(button.dataset.move);
    [trip[from], trip[to]] = [trip[to], trip[from]];
    storeTrip();
    one(`[data-index="${to}"]:not(:disabled)`)?.focus();
  });
}

if (one('#download')) one('#download').onclick = () => {
  const lines = trip.map((id, i) => {
    const p = findPlace(id);
    return [`${i + 1}. ${p.name}, ${p.area}`, p.time, p.description, p.tip, mapLink(p)].join('\n');
  });
  const file = new Blob(['GOA TRAILS — MY TRIP\n\n', lines.join('\n\n')], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.download = 'My-Goa-Trip.txt';
  link.href = URL.createObjectURL(file);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
};

function updateButtons() {
  all('[data-save]').forEach(button => {
    const place = findPlace(button.dataset.save);
    const saved = trip.includes(place.id);
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', saved ? 'Remove ' + place.name + ' from My Trip' : 'Save ' + place.name + ' to My Trip');
    if (button.classList.contains('pill')) {
      button.innerHTML = icon('heart') + (saved ? 'Saved to My Trip' : 'Save to My Trip');
    }
  });
  if (one('#save-route')) {
    const complete = routeIds().every(id => trip.includes(id));
    one('#save-route').disabled = complete;
    one('#save-route').textContent = complete ? 'Route saved' : 'Save route';
  }
}
function updateTrip() {
  one('.trip-count').hidden = !trip.length;
  one('.trip-count').textContent = trip.length;
  if (one('#saved')) displayTrip();
  updateButtons();
  if (localMode) {
    all('a[href*=".html"]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('stops', trip.join(','));
      link.href = url.href;
    });
  }
}

if (one('#cards')) displayPlaces();
updateTrip();
function syncTrip() {
  trip = readTrip();
  updateTrip();
}
window.addEventListener('pageshow', syncTrip);
window.addEventListener('storage', syncTrip);

