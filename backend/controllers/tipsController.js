import { Tip } from '../models/Tip.js';

export const getTips = async (req, res) => {
  try {
    const { category } = req.query;
    let query = { published: true };
    if (category && category !== 'all') query.category = category;

    const tips = await Tip.find(query).sort({ createdAt: -1 });
    res.json(tips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTipById = async (req, res) => {
  try {
    const tip = await Tip.findById(req.params.id);
    if (!tip) return res.status(404).json({ message: 'Tip not found' });
    res.json(tip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTip = async (req, res) => {
  try {
    const tip = await Tip.create(req.body);
    res.status(201).json(tip);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTip = async (req, res) => {
  try {
    const tip = await Tip.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!tip) return res.status(404).json({ message: 'Tip not found' });
    res.json(tip);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTip = async (req, res) => {
  try {
    const tip = await Tip.findByIdAndDelete(req.params.id);
    if (!tip) return res.status(404).json({ message: 'Tip not found' });
    res.json({ message: 'Tip removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

