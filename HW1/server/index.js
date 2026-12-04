const express = require('express');
const mongoose = require('mongoose');
const DeckProgress = require('./models/DeckProgress');
const app = express();
app.use(express.json());
const port = 3000;

app.use(express.static(`${__dirname}/public`));
const cards = [
  { id: '1', name: 'An', bio: 'Thích cà phê và đọc sách.' },
  { id: '2', name: 'Bình', bio: 'Cuối tuần hay đi leo núi.' },
  { id: '3', name: 'Chi', bio: 'Thích chụp ảnh và nuôi mèo.' },
];

app.get('/api/cards', (req, res) => {
  res.json(cards);
});
app.get('/api/progress/:sessionId', async (req, res) => {
  try {
    const progress = await DeckProgress.findById(req.params.sessionId).lean();
    res.json({ swipes: progress?.swipes ?? [] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Không đọc được tiến độ.' });
  }
});

app.put('/api/progress/:sessionId', async (req, res) => {
  const swipes = req.body?.swipes;
  const validSwipes = Array.isArray(swipes) && swipes.every((swipe, index) =>
    swipe?.cardId === cards[index]?.id &&
    (swipe?.direction === 'left' || swipe?.direction === 'right') &&
    index < cards.length
  );

  if (!validSwipes) {
    return res.status(400).json({ error: 'Lịch sử vuốt không hợp lệ.' });
  }

  try {
    await DeckProgress.updateOne(
      { _id: req.params.sessionId },
      { $set: { swipes } },
      { upsert: true, runValidators: true }
    );
    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Không lưu được tiến độ.' });
  }
});
async function startServer() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/hw1');

    console.log('Da ket noi MongoDB');

    app.listen(port, () => {
      console.log(`Server dang chay tai http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Loi ket noi MongoDB:', error.message);
    process.exitCode = 1;
  }
}

startServer();