const express = require('express');
const mongoose = require('mongoose');
const auth = require('../middleware/auth');
const Event = require('../models/Event');
const SwapRequest = require('../models/SwapRequest');

const router = express.Router();

// POST /api/swap-request
router.post('/swap-request', auth, async (req, res) => {
  const { mySlotId, theirSlotId } = req.body;
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const my = await Event.findById(mySlotId).session(session);
    const their = await Event.findById(theirSlotId).session(session);
    if (!my || !their) throw new Error('Missing slot(s)');
    if (!my.owner.equals(req.user._id)) throw new Error('You do not own mySlot');
    if (their.owner.equals(req.user._id)) throw new Error('Cannot swap with your own slot');
    if (my.status !== 'SWAPPABLE' || their.status !== 'SWAPPABLE') throw new Error('Both slots must be SWAPPABLE');

    const swap = await SwapRequest.create([{
      requester: req.user._id,
      responder: their.owner,
      requesterEvent: my._id,
      responderEvent: their._id,
      status: 'PENDING'
    }], { session });

    my.status = 'SWAP_PENDING';
    their.status = 'SWAP_PENDING';
    await my.save({ session });
    await their.save({ session });

    await session.commitTransaction();
    session.endSession();
    res.json({ success: true, swap: swap[0] });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: err.message || 'Swap request failed' });
  }
});

// GET /api/swap-requests
router.get('/swap-requests', auth, async (req, res) => {
  const incoming = await SwapRequest.find({ responder: req.user._id }).populate('requesterEvent responderEvent requester responder');
  const outgoing = await SwapRequest.find({ requester: req.user._id }).populate('requesterEvent responderEvent requester responder');
  res.json({ incoming, outgoing });
});

// POST /api/swap-response/:id  body: { accept: true/false }
router.post('/swap-response/:id', auth, async (req, res) => {
  const { accept } = req.body;
  const requestId = req.params.id;
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const swap = await SwapRequest.findById(requestId).session(session);
    if (!swap) throw new Error('Not found');
    if (!swap.responder.equals(req.user._id)) throw new Error('Not authorized');
    if (swap.status !== 'PENDING') throw new Error('Already handled');

    const requesterEvent = await Event.findById(swap.requesterEvent).session(session);
    const responderEvent = await Event.findById(swap.responderEvent).session(session);
    if (!requesterEvent || !responderEvent) throw new Error('Event missing');

    if (!accept) {
      requesterEvent.status = 'SWAPPABLE';
      responderEvent.status = 'SWAPPABLE';
      swap.status = 'REJECTED';
      await requesterEvent.save({ session });
      await responderEvent.save({ session });
      await swap.save({ session });
      await session.commitTransaction();
      session.endSession();
      return res.json({ success: true, status: 'REJECTED' });
    }

    // Accept: swap owners and set to BUSY
    const aOwner = requesterEvent.owner;
    const bOwner = responderEvent.owner;
    requesterEvent.owner = bOwner;
    responderEvent.owner = aOwner;
    requesterEvent.status = 'BUSY';
    responderEvent.status = 'BUSY';

    swap.status = 'ACCEPTED';
    await requesterEvent.save({ session });
    await responderEvent.save({ session });
    await swap.save({ session });

    await session.commitTransaction();
    session.endSession();
    res.json({ success: true, status: 'ACCEPTED' });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: err.message || 'Swap response failed' });
  }
});

module.exports = router;
