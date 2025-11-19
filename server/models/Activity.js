import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['performed', 'assisted'], 
    required: true 
  },
  msmeName: { type: String }, // Name of the MSME assisted
  date: { type: Date, default: Date.now },
  employeeName: { type: String, required: true }, // Could be a user ID in a full auth system
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Activity', activitySchema);
