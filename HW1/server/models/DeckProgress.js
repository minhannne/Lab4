const mongoose = require('mongoose');

const swipeSchema = new mongoose.Schema(
  {
    cardId: { type: String, required: true },
    direction: {
      type: String,
      enum: ['left', 'right'],
      required: true,
    },
  },
  { _id: false }
);

const deckProgressSchema = new mongoose.Schema({
  _id: { type: String },
  swipes: { type: [swipeSchema], default: [] },
});

module.exports = mongoose.model('DeckProgress', deckProgressSchema);