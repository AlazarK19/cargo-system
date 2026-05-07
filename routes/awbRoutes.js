const express = require("express");
const router = express.Router();
const AWB = require("../models/Awb");

router.post("/", async (req, res) => {
  try {
    const awb = new AWB(req.body);
    await awb.save();
    res.json(awb);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const awbs = await AWB.find().sort({ createdAt: -1 });
    res.json(awbs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await AWB.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await AWB.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;