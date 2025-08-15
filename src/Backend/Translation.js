const mongoose = require('mongoose');

const translationSchema = new mongoose.Schema({
  userId: String,
  inputText: String,
  translatedText: String,
  sourceLang: String,
  targetLang: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Translation', translationSchema);
