const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true,
    },
    appointment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
    },
    date: {
        type: Date,
        default: Date.now,
    },
    type: {
        type: String,
        enum: ['Odontology', 'Orthodontics'],
        required: true,
    },
    findings: [{
        toothNumber: Number,
        condition: String, // e.g., "Cavity", "Filling", "Missing", "Healthy"
        notes: String,
    }],
    procedures: [{
        description: String,
        toothNumber: Number,
        cost: Number,
    }],
    notes: String,
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }
}, { timestamps: true });

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
