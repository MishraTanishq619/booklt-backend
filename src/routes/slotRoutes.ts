import express from 'express';
import Slot, {ISlot} from '../models/Slot';
// import Slot from '../../models/Slot';

const router = express.Router();

// @route   GET api/slots/:id
// @desc    Get slot by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ msg: 'Slot not found' });
    }
    res.json(slot);
  } catch (err: any) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Slot not found' });
    }
    res.status(500).send('Server Error');
  }
});

export default router;
