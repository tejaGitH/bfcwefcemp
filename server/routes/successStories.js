import express from 'express';
import multer from 'multer';
import SuccessStory from '../models/SuccessStory.js';

const router = express.Router();

// Configure Multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Get all success stories
router.get('/', async (req, res) => {
  try {
    const stories = await SuccessStory.find().sort({ date: -1 });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new success story
router.post('/', upload.single('image'), async (req, res) => {
  const storyData = {
    title: req.body.title,
    description: req.body.description,
    msmeName: req.body.msmeName,
    date: req.body.date
  };

  if (req.file) {
    storyData.imagePath = req.file.path;
  }

  const story = new SuccessStory(storyData);

  try {
    const newStory = await story.save();
    res.status(201).json(newStory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
