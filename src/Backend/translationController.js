const Translation = require('../models/Translation');

exports.saveTranslation = async (req, res) => {
  const { userId, inputText, translatedText, sourceLang, targetLang } = req.body;
  const translation = new Translation({ userId, inputText, translatedText, sourceLang, targetLang });
  await translation.save();
  res.status(201).json({ success: true });
};

exports.getTranslations = async (req, res) => {
  const { userId } = req.params;
  const translations = await Translation.find({ userId }).sort({ createdAt: -1 });
  res.json(translations);
};
