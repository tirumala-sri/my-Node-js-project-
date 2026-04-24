const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
  brand_name: { type: String, required: true },
  founder_name: { type: String, required: true },
  category: { type: String, required: true },
  monthly_revenue: { type: Number, min: 0 },
  website: String,
  status: { type: String, default: 'SUBMITTED' },
}, { timestamps: true });

module.exports = mongoose.model('Brand', brandSchema); 