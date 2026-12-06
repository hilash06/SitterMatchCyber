const express = require('express');
const controller = require('../controllers/sitters');
const router = express.Router();

router.get('/', controller.getSitters);
router.get('/affordable', controller.getAffordableSitters);
router.post('/', controller.createSitter);

module.exports = router;