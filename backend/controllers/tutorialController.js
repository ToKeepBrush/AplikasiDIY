const Tutorial = require("../models/Tutorial");

exports.getAll = async (req, res) => {
    try {
        const { category, difficulty, search } = req.query;
        const filter = {};

        if (category) filter.category = category;
        if (difficulty) filter.difficulty = difficulty;
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        const tutorials = await Tutorial.find(filter).sort({ createdAt: -1 });
        res.json(tutorials);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const tutorial = await Tutorial.findById(req.params.id);
        if (!tutorial) return res.status(404).json({ message: "Tutorial tidak ditemukan" });
        res.json(tutorial);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
