const Sitter = require('../models/sitters');

exports.getSitters = async (req, res) => {
  try {
    const sitters = await Sitter.getAll();
    res.status(200).json(sitters);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.getAffordableSitters = async (req, res) => {
  try {
    const sitters = await Sitter.getAffordable();
    res.status(200).json(sitters);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.createSitter = async (req, res) => {
  try {
    const { name, city, hourlyRate, rating, experienceYears } = req.body || {};

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof city !== 'string' || !city.trim() ||
      typeof hourlyRate !== 'number' || !Number.isFinite(hourlyRate) || hourlyRate <= 0 ||
      typeof rating !== 'number' || !Number.isFinite(rating) || rating < 0 || rating > 5 ||
      typeof experienceYears !== 'number' || !Number.isFinite(experienceYears) || experienceYears < 0
    ) {
      return res.status(400).json({ message: 'Invalid sitter input data' });
    }

    const sitter = new Sitter(
      name.trim(),
      city.trim(),
      hourlyRate,
      rating,
      experienceYears
    );
    const insertedId = await sitter.save();

    res.status(201).json({
      message: 'Sitter saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};