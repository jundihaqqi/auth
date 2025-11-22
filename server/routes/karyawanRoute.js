const express = require('express');
const router = express.Router();
const karyawanController = require('../controllers/karyawanController');
const auth = require('../middleware/auth');

router.post('/', auth, karyawanController.createKaryawan);
router.get('/', auth, karyawanController.getAllKaryawan);
router.get('/:id', auth, karyawanController.getKaryawanById);
router.put('/:id', auth, karyawanController.updateKaryawan);
router.delete('/:id', auth, karyawanController.deleteKaryawan);

module.exports = router;