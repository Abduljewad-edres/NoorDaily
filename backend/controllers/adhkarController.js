import { Adhkar } from '../models/Adhkar.js';

export const getAdhkar = async (req, res) => {
  try {
    const { category } = req.query;
    let query = { published: true };
    if (category) query.category = category;

    const adhkar = await Adhkar.find(query);
    res.json(adhkar);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdhkarById = async (req, res) => {
  try {
    const item = await Adhkar.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Adhkar item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAdhkar = async (req, res) => {
  try {
    const item = await Adhkar.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateAdhkar = async (req, res) => {
  try {
    const item = await Adhkar.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Adhkar item not found' });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteAdhkar = async (req, res) => {
  try {
    const item = await Adhkar.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Adhkar item not found' });
    res.json({ message: 'Adhkar item removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

