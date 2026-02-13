const mongoose = require("mongoose");

const stepSchema = new mongoose.Schema({
    title: String,
    description: String
}, { _id: false });

const tutorialSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true },
    duration: { type: String, required: true },
    description: { type: String, required: true },
    thumbnail: { type: String, required: true },
    materials: [String],
    steps: [stepSchema],
    safetyTips: [String]
}, { timestamps: true });

module.exports = mongoose.model("Tutorial", tutorialSchema);
