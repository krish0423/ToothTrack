const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    items: [{
        description: String,
        quantity: { type: Number, default: 1 },
        unitPrice: Number,
        total: Number,
    }],
    subtotal: Number,
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    status: {
        type: String,
        enum: ['Paid', 'Pending', 'Overdue', 'Cancelled'],
        default: 'Pending',
    },
    paymentMethod: {
        type: String,
        enum: ['Cash', 'Card', 'Transfer', 'Insurance'],
    },
    dueDate: Date,
    notes: String,
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
