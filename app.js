
// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}

// Simple local-storage checklist
const listEl = document.getElementById('packing');
const inputEl = document.getElementById('item');
const addBtn = document.getElementById('add');
const clearBtn = document.getElementById('clear');
const KEY = 'packing-list';

function render() {
  listEl.innerHTML = '';
  const items = JSON.parse(localStorage.getItem(KEY) || '[]');
  items.forEach((text, i) => {
    const li = document.createElement('li');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.addEventListener('change', () => {
      li.classList.toggle('done', cb.checked);
    });
    const span = document.createElement('span');
    span.textContent = text;
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      items.splice(i, 1);
      localStorage.setItem(KEY, JSON.stringify(items));
      render();
    });
    li.append(cb, span, del);
    listEl.appendChild(li);
  });
}

addBtn?.addEventListener('click', () => {
  const items = JSON.parse(localStorage.getItem(KEY) || '[]');
  const v = (inputEl.value || '').trim();
  if (!v) return;
  items.push(v);
  localStorage.setItem(KEY, JSON.stringify(items));
  inputEl.value = '';
  render();
});

clearBtn?.addEventListener('click', () => {
  localStorage.removeItem(KEY);
  render();
});

render();
