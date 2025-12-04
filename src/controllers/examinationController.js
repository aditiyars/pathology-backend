const Examination = require("../models/Examination");

exports.getAllExaminations = async (req, res) => {
  try {
    const examinations = await Examination.getAll();
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getExaminationById = async (req, res) => {
  try {
    const { id } = req.params;
    const examination = await Examination.getById(id);

    if (!examination) {
      return res.status(404).json({ error: "Pemeriksaan tidak ditemukan" });
    }

    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createExamination = async (req, res) => {
  try {
    const examination = await Examination.create(req.body);
    res.status(201).json(examination);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateExamination = async (req, res) => {
  try {
    const { id } = req.params;
    const examination = await Examination.update(id, req.body);
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteExamination = async (req, res) => {
  try {
    const { id } = req.params;
    await Examination.delete(id);
    res.json({ message: "Pemeriksaan berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.searchExaminations = async (req, res) => {
  try {
    const { keyword } = req.query;
    const examinations = await Examination.search(keyword || "");
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
