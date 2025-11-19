import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  type: { 
    type: String, 
    enum: ['template', 'ppt', 'tool', 'other'], 
    required: true 
  },
  filePath: { type: String, required: true },
  uploadedBy: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Resource', resourceSchema);
