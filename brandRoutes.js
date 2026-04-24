const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/brandController');

router.post('/', ctrl.createBrand);
router.get('/', ctrl.getBrands);
router.get('/summary', ctrl.summary);
router.get('/:id', ctrl.getBrand);
router.patch('/:id/status', ctrl.updateStatus);
router.post('/:id/notes', ctrl.addNote);

module.exports = router; 