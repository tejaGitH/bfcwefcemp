import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Static folder for uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bfc_app')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Import Routes
import activityRoutes from './routes/activities.js';
import eventRoutes from './routes/events.js';
import resourceRoutes from './routes/resources.js';
import successStoryRoutes from './routes/successStories.js';

// Use Routes
app.use('/api/activities', activityRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/success-stories', successStoryRoutes);

// Routes Placeholder
app.get('/', (req, res) => {
  res.send('BFC API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
