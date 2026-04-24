# 🎬 OTT Trending Movies Extension

A sleek, real-time Chrome extension that leverages **Gemini 3.1 Flash Lite** to identify the top 3 trending movies across major OTT platforms like Netflix, Prime Video, and Disney+.

## You Tube Link
https://youtu.be/H5cRO9lLvD4

## ✨ Features
- **Real-time AI Analytics**: Fetches trending data directly via Gemini's LLM processing.
- **Glassmorphism UI**: A premium, modern design with smooth animations and a dark-mode aesthetic.
- **Live System Logs**: Watch the fetch sequence in real-time, from connecting to Gemini to parsing the final results.
- **Smart Fallback**: Automatically switches to local data (`movies.json`) if the API key is missing or invalid.

## 🚀 Getting Started

### 1. Prerequisites
- A Google Gemini API Key. You can get one for free at the [Google AI Studio](https://aistudio.google.com/app/apikey).

### 2. Configuration
Open `popup.js` and locate line 15:
```javascript
const GEMINI_API_KEY = 'YOUR_API_KEY_HERE';
```
Replace the placeholder with your actual API key.

### 3. Installation
1. Open Chrome and go to `chrome://extensions/`.
2. Enable **Developer mode** in the top right corner.
3. Click **Load unpacked** and select the root directory of this project.
4. Pin the extension for quick access!

## 🛠️ Technical Stack
- **AI Model**: Gemini 3.1 Flash Lite Preview
- **Logic**: Vanilla JavaScript (Async/Await)
- **Design**: Modern CSS with Glassmorphism
- **API**: Google Generative Language API (v1beta)

## 📁 Project Structure
- `manifest.json`: Extension configuration and permissions.
- `popup.html`: The visual structure of the movie tracker.
- `popup.css`: Premium styling and animations.
- `popup.js`: Core logic for API integration and data rendering.
- `movies.json`: Static fallback data.

---
*Created with ❤️ powered by Gemini Flash.*
