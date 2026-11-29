const express = require('express');
const pengaduanController = require('../controllers/pengaduanController.cjs');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware.cjs');

const router = express.Router();

router.use(authenticate);

router.get('/', authorizeRoles('mahasiswa', 'admin'), pengaduanController.getAll);
router.get('/:id', authorizeRoles('mahasiswa', 'admin'), pengaduanController.getById);
router.post('/', authorizeRoles('mahasiswa'), pengaduanController.create);
router.put('/:id', authorizeRoles('mahasiswa'), pengaduanController.update);
router.patch('/:id/status', authorizeRoles('admin'), pengaduanController.updateStatus);
router.delete('/:id', authorizeRoles('mahasiswa'), pengaduanController.remove);

module.exports = router;