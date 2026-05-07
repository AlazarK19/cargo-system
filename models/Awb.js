const mongoose = require("mongoose");

const awbSchema = new mongoose.Schema({
  awbNumber: { type: String, required: true },
  shipper: String,
  consignee: String,
  origin: String,
  destination: String,
  weight: Number,
  status: { type: String, default: "Booked" },
  createdBy: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AWB", awbSchema);