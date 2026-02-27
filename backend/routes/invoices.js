const express = require('express');
const router = express.Router();
const { getInvoices, createInvoice, updateInvoice, getInvoiceById } = require('../controllers/invoiceController');

router.get('/', getInvoices);
router.post('/', createInvoice);
router.get('/:id', getInvoiceById);
router.put('/:id', updateInvoice);

module.exports = router;
