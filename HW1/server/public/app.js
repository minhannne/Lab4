const cardElement = document.querySelector('#card');
const undoButton = document.querySelector('#undo');
const scoreElement = document.querySelector('#score');
const saveStatus = document.querySelector('#save-status');

let cardQueue = [];
const undoStack = [];

let progressUrl;
let saving = false;
let swipeStart = null;

function renderCard() {
  const card = cardQueue[0];

  cardElement.textContent = card
    ? `${card.name} — ${card.bio}`
    : 'Đã hết thẻ.';

  undoButton.disabled = undoStack.length === 0;

  const score = undoStack.reduce(
    (total, swipe) => total + (swipe.direction === 'right' ? 2 : -1),
    0
  );
  scoreElement.textContent = score;
}

async function loadCards() {
  try {
    let sessionId = localStorage.getItem('hw1-session-id');

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem('hw1-session-id', sessionId);
    }

    progressUrl = `/api/progress/${encodeURIComponent(sessionId)}`;

    const [cardsResponse, progressResponse] = await Promise.all([
      fetch('/api/cards'),
      fetch(progressUrl),
    ]);

    if (!cardsResponse.ok || !progressResponse.ok) {
      throw new Error('Không tải được thẻ hoặc tiến độ.');
    }

    const cards = await cardsResponse.json();
    const { swipes } = await progressResponse.json();

    if (swipes.some((swipe, index) => cards[index]?.id !== swipe.cardId)) {
      throw new Error('Tiến độ đã lưu không khớp bộ thẻ.');
    }

    undoStack.push(...swipes.map((swipe, index) => ({
      card: cards[index],
      direction: swipe.direction,
    })));

    cardQueue = cards.slice(swipes.length);
    renderCard();
  } catch (error) {
    cardElement.textContent = 'Không tải được thẻ hoặc tiến độ.';
    console.error(error);
  }
}

async function saveProgress(history) {
  if (saving) return false;

  saving = true;
  saveStatus.textContent = 'Đang lưu…';

  try {
    const response = await fetch(progressUrl, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        swipes: history.map(({ card, direction }) => ({
          cardId: card.id,
          direction,
        })),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    saveStatus.textContent = '';
    return true;
  } catch (error) {
    saveStatus.textContent = 'Không lưu được tiến độ. Bạn thử lại nhé.';
    console.error(error);
    return false;
  } finally {
    saving = false;
  }
}

async function swipeCard(direction) {
  const card = cardQueue[0];
  if (!card) return;

  const swipe = { card, direction };
  const saved = await saveProgress([...undoStack, swipe]);
  if (!saved) return;

  cardQueue.shift();
  undoStack.push(swipe);
  renderCard();
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

  event.preventDefault();
  if (event.repeat) return;

  const direction = event.key === 'ArrowLeft' ? 'left' : 'right';
  swipeCard(direction);
});

cardElement.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;

  swipeStart = { x: event.clientX, y: event.clientY };
  cardElement.setPointerCapture(event.pointerId);
});

cardElement.addEventListener('pointerup', (event) => {
  if (!event.isPrimary || !swipeStart) return;

  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = null;

  if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;

  swipeCard(dx < 0 ? 'left' : 'right');
});

cardElement.addEventListener('lostpointercapture', (event) => {
  if (event.isPrimary) swipeStart = null;
});

undoButton.addEventListener('click', async () => {
  if (undoStack.length === 0) return;

  const saved = await saveProgress(undoStack.slice(0, -1));
  if (!saved) return;

  const { card } = undoStack.pop();
  cardQueue.unshift(card);
  renderCard();
});

loadCards();