const express = require('express');
const router = express.Router();
const {
  saveTranslation,
  getTranslations,
} = require('../controllers/translationController');

router.post('/', saveTranslation);
router.get('/:userId', getTranslations);

module.exports = router;
