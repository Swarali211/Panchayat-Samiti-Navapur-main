const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  eligibility: { type: String, required: true },
  benefits: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String },
  color: { type: String },
  detailedDescription: { type: String },
  eligibilityCriteria: [{ type: String }],
  detailedBenefits: { type: String },
  requiredDocuments: [{ type: String }],
  applicationProcess: { type: String },
  department: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);
