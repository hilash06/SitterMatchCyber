const express = require('express');
const controller = require('../controllers/parents');
const router = express.Router();

router.get('/', controller.getParents);
router.get('/toddlers', controller.getParentsWithToddlers);
router.post('/', controller.createParent);

module.exports = router;