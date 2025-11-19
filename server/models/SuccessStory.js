import mongoose from 'mongoose';

const successStorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  msmeName: { type: String },
  imagePath: { type: String }, // Optional image
  date: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('SuccessStory', successStorySchema);
