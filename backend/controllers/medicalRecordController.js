const MedicalRecord = require('../models/MedicalRecord');

exports.getMedicalRecords = async (req, res) => {
    try {
        const { patientId } = req.query;
        const query = patientId ? { patient: patientId } : {};
        const records = await MedicalRecord.find(query)
            .populate('doctor', 'name')
            .sort({ date: -1 });
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createMedicalRecord = async (req, res) => {
    try {
        const record = await MedicalRecord.create(req.body);
        res.status(201).json(record);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateMedicalRecord = async (req, res) => {
    try {
        const record = await MedicalRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!record) return res.status(404).json({ message: 'Record not found' });
        res.status(200).json(record);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
