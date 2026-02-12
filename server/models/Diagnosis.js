import mongoose from 'mongoose';

const diagnosisSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, required: true },
  diagnosis: { type: String },
  roast: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// This "export default" is what fixes your specific error!
const Diagnosis = mongoose.model('Diagnosis', diagnosisSchema);
export default Diagnosis;