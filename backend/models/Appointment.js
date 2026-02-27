const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    startTime: {
        type: String, // e.g., "09:00"
        required: true,
    },
    endTime: {
        type: String, // e.g., "10:00"
        required: true,
    },
    reason: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['Odontology', 'Orthodontics', 'Checkup', 'Emergency'],
        default: 'Odontology',
    },
    status: {
        type: String,
        enum: ['Scheduled', 'Confirmed', 'Completed', 'Cancelled', 'No Show'],
        default: 'Scheduled',
    },
    notes: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
