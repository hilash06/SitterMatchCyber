const Parent = require('../models/parents');

exports.getParents = async (req, res) => {
  try {
    const parents = await Parent.getAll();
    res.status(200).json(parents);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.getParentsWithToddlers = async (req, res) => {
  try {
    const parents = await Parent.getWithToddlers();
    res.status(200).json(parents);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.createParent = async (req, res) => {
  try {
    const { name, city, childrenCount, youngestChildAge } = req.body || {};

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof city !== 'string' || !city.trim() ||
      typeof childrenCount !== 'number' || !Number.isFinite(childrenCount) || childrenCount <= 0 ||
      typeof youngestChildAge !== 'number' || !Number.isFinite(youngestChildAge) || youngestChildAge < 0
    ) {
      return res.status(400).json({ message: 'Invalid parent input data' });
    }

    const parent = new Parent(
      name.trim(),
      city.trim(),
      childrenCount,
      youngestChildAge
    );
    const insertedId = await parent.save();

    res.status(201).json({
      message: 'Parent saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};