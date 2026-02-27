const express = require('express');
const router = express.Router();
const { getMedicalRecords, createMedicalRecord, updateMedicalRecord } = require('../controllers/medicalRecordController');

router.get('/', getMedicalRecords);
router.post('/', createMedicalRecord);
router.put('/:id', updateMedicalRecord);

module.exports = router;
