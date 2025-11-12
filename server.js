import express from 'express';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { editImage } from './server/services/geminiService.js';

// ES module dirname workaround
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configure multer for file uploads (memory storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PNG, JPG, and WEBP are allowed.'));
    }
  },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API Routes
app.post('/api/edit-image', upload.array('images', 2), async (req, res) => {
  try {
    if (!req.files || req.files.length !== 2) {
      return res.status(400).json({ error: 'Exactly 2 images are required' });
    }

    const useCaseData = JSON.parse(req.body.useCase);

    // Convert multer files to File-like objects
    const files = req.files.map(file => ({
      buffer: file.buffer,
      type: file.mimetype,
      name: file.originalname,
    }));

    const resultImageUrl = await editImage(useCaseData, files);

    res.json({ resultImageUrl });
  } catch (error) {
    console.error('Error processing image:', error);
    res.status(500).json({
      error: error.message || 'Failed to process image'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve the main HTML file for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
