# Product Comparison Tool Setup

## Getting Started

1. **Set up your Gemini API Key:**
   - Open the `.env` file in your project root
   - Replace `your_gemini_api_key_here` with your actual Gemini API key
   - Get your API key from: https://makersuite.google.com/app/apikey

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## How to Use

1. Open your browser and go to the local development URL (usually http://localhost:5173)
2. Paste an Amazon or Flipkart product URL in the input field
3. Click "Analyze Product" to get:
   - Product name and price
   - Ratings and review count
   - Top positive and negative comments
   - Platform comparison and recommendation

## Features

- ✅ Beautiful, modern UI with gradient backgrounds
- ✅ Responsive design for mobile and desktop
- ✅ Real-time product analysis using Gemini AI
- ✅ Price, rating, and review extraction
- ✅ Top and worst comment analysis
- ✅ Platform comparison and recommendations
- ✅ Error handling and loading states

## Supported Platforms

- Amazon (amazon.com, amazon.in, etc.)
- Flipkart (flipkart.com)

## Note

This tool uses AI to analyze product information. For the most accurate results, make sure your Gemini API key is properly configured and has sufficient quota.

