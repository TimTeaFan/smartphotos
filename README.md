<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# SmartPhotos - Nano Banana Image Editor

A powerful image editing application powered by Google Gemini AI. Upload photos and use AI to seamlessly add people to group photos or enhance smiles in your pictures.

View your app in AI Studio: https://ai.studio/apps/drive/11aLHuuVTePBNc9ZnXVy44KfuecrCiQPe

## 🚀 Features

- **Include Person in Photo**: Seamlessly add a person from one photo into a group picture
- **Enhance a Smile**: Improve a person's smile and expression using a reference photo
- **AI-Powered**: Uses Google Gemini 2.5 Flash Image model for photorealistic results
- **Modern UI**: Clean, dark-themed interface built with Tailwind CSS
- **Secure**: API keys stored server-side, never exposed to the client

## 🏗️ Technology Stack

- **Backend**: Express.js (Node.js)
- **Frontend**: Vanilla JavaScript (ES6 modules)
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (@google/genai)
- **File Upload**: Multer

## 📋 Prerequisites

- Node.js (v16 or higher)
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smartphotos
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   PORT=3000
   ```

4. **Run the application**
   ```bash
   npm start
   ```

   Or for development:
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to: `http://localhost:3000`

## 📁 Project Structure

```
smartphotos/
├── server.js                    # Express server and API routes
├── server/
│   ├── services/
│   │   └── geminiService.js    # Gemini AI integration
│   └── constants.js            # Use case definitions
├── public/                     # Static frontend files
│   ├── index.html             # Main HTML file
│   └── js/
│       ├── app.js             # Main application logic
│       ├── components.js      # UI component rendering
│       ├── api.js             # Backend API client
│       └── constants.js       # Frontend constants
├── package.json
├── .env.example
└── README.md
```

## 🔌 API Endpoints

### `POST /api/edit-image`
Edit images using AI

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `useCase`: JSON string with use case configuration
  - `images`: Array of 2 image files (PNG, JPG, WEBP, max 10MB each)

**Response:**
```json
{
  "resultImageUrl": "data:image/png;base64,..."
}
```

### `GET /api/health`
Health check endpoint

**Response:**
```json
{
  "status": "ok"
}
```

## 🎨 Use Cases

### 1. Include Person in Photo
Add a person from a separate photo into a group picture. The AI seamlessly integrates them with natural lighting and shadows.

**Inputs:**
- Group Photo (main image)
- Person to Add (reference image)

### 2. Enhance a Smile
Improve a person's smile and expression using a reference photo with a better smile.

**Inputs:**
- Main Photo (photo to edit)
- Reference Photo (with the smile to use)

## 🔒 Security

- API keys are stored server-side in environment variables
- File uploads are validated for type and size
- CORS enabled for security
- Multer middleware for secure file handling

## 🚀 Deployment

### Deploy to any Node.js hosting platform:

1. Set environment variable `GEMINI_API_KEY` on your hosting platform
2. Set `PORT` if required (defaults to 3000)
3. Deploy the application
4. Ensure `npm install` and `npm start` are configured in your deployment settings

### Recommended Platforms:
- Railway
- Render
- Heroku
- DigitalOcean App Platform
- AWS Elastic Beanstalk

## 🐛 Troubleshooting

**Issue**: "API_KEY environment variable not set"
- **Solution**: Create a `.env` file with your `GEMINI_API_KEY`

**Issue**: Port already in use
- **Solution**: Change the `PORT` in `.env` or stop the process using port 3000

**Issue**: File upload fails
- **Solution**: Ensure images are under 10MB and in PNG, JPG, or WEBP format

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This project was migrated from React to Express.js + Vanilla JavaScript for better performance and simpler deployment.

## 📧 Support

For issues or questions, please open an issue in the repository.
