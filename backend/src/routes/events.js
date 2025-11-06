const express = require('express');
const Event = require('../models/Event');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { title, startTime, endTime, status } = req.body;
  const event = await Event.create({ title, startTime, endTime, status: status || 'BUSY', owner: req.user._id });
  res.json(event);
});

router.get('/', auth, async (req, res) => {
  const events = await Event.find({ owner: req.user._id }).sort({ startTime: 1 });
  res.json(events);
});

router.put('/:id', auth, async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ message: 'Not found' });
  if (!ev.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  const { title, startTime, endTime, status } = req.body;
  if (title) ev.title = title;
  if (startTime) ev.startTime = startTime;
  if (endTime) ev.endTime = endTime;
  if (status) ev.status = status;
  await ev.save();
  res.json(ev);
});

router.delete('/:id', auth, async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ message: 'Not found' });
  if (!ev.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  await ev.remove();
  res.json({ success: true });
});

router.get('/swappable/all', auth, async (req, res) => {
  const slots = await Event.find({ status: 'SWAPPABLE', owner: { $ne: req.user._id } }).populate('owner', 'name email');
  res.json(slots);
});

module.exports = router;
