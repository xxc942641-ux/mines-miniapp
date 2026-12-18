const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const FIELD_SIZE = 16;
let mines = new Set();
let opened = new Set();
let gameActive = false;

function initField() {
  const field = document.getElementById('field');
  field.innerHTML = '';
  for (let i = 0; i < FIELD_SIZE; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    cell.onclick = () => openCell(i);
    field.appendChild(cell);
  }
}

function startGame() {
  mines = new Set();
  while (mines.size < 4) {
    mines.add(Math.floor(Math.random() * FIELD_SIZE));
  }
  opened = new Set();
  gameActive = true;
  document.querySelectorAll('.cell').forEach(c => {
    c.className = 'cell';
    c.textContent = '';
  });
  document.getElementById('status').textContent = 'Игра началась. Открывай клетки!';
}

function openCell(i) {
  if (!gameActive || opened.has(i)) return;
  opened.add(i);
  const cell = document.querySelector(`.cell[data-index="${i}"]`);
  if (mines.has(i)) {
    cell.classList.add('mine');
    cell.textContent = '💣';
    gameActive = false;
    document.getElementById('status').textContent = 'Взрыв! Игра окончена.';
  } else {
    cell.classList.add('safe');
    cell.textContent = '💎';
    const mult = (1 + opened.size * 0.2).toFixed(2);
    document.getElementById('status').textContent = `Множитель: x${mult}`;
  }
}

document.getElementById('start').onclick = startGame;
initField();