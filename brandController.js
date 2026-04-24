const Brand = require('../models/Brand');
const Note = require('../models/Note');

// CREATE BRAND
exports.createBrand = async (req, res) => {
  try {
    const brand = await Brand.create(req.body);
    res.json(brand);
  } catch (err) {
    res.status(400).json(err);
  }
};

// GET ALL BRANDS
exports.getBrands = async (req, res) => {
  const { status, category } = req.query;
  let filter = {};
  if (status) filter.status = status;
  if (category) filter.category = category;

  const brands = await Brand.find(filter);
  res.json(brands);
};

// GET SINGLE BRAND
exports.getBrand = async (req, res) => {
  const brand = await Brand.findById(req.params.id);
  const notes = await Note.find({ brand_id: req.params.id });
  res.json({ ...brand._doc, notes });
};

// ADD NOTE
exports.addNote = async (req, res) => {
  const note = await Note.create({
    brand_id: req.params.id,
    note: req.body.note
  });
  res.json(note);
};

// STATUS UPDATE
const flow = ['SUBMITTED', 'UNDER_REVIEW', 'SHORTLISTED', 'ACCEPTED', 'REJECTED'];

exports.updateStatus = async (req, res) => {
  const brand = await Brand.findById(req.params.id);
  const currentIndex = flow.indexOf(brand.status);
  const newIndex = flow.indexOf(req.body.status);

  if (newIndex !== currentIndex + 1) {
    return res.status(400).json({ error: 'Invalid status transition' });
  }

  brand.status = req.body.status;
  await brand.save();

  res.json(brand);
};

// SUMMARY
exports.summary = async (req, res) => {
  const total = await Brand.countDocuments();

  const data = {
    total,
    submitted: await Brand.countDocuments({ status: 'SUBMITTED' }),
    under_review: await Brand.countDocuments({ status: 'UNDER_REVIEW' }),
    shortlisted: await Brand.countDocuments({ status: 'SHORTLISTED' }),
    accepted: await Brand.countDocuments({ status: 'ACCEPTED' }),
    rejected: await Brand.countDocuments({ status: 'REJECTED' })
  };

  res.json(data);
};