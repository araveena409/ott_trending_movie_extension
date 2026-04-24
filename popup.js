const moviesData = 'movies.json';
const logsEl = document.getElementById('logs');
const movieListEl = document.getElementById('movie-list');

function addLog(tool, message) {
  const time = new Date().toLocaleTimeString();
  const log = document.createElement('div');
  log.className = 'log-entry';
  log.innerHTML = `<span class="log-time">[${time}]</span> <span class="log-tool">${tool}</span>: ${message}`;
  logsEl.appendChild(log);
  logsEl.scrollTop = logsEl.scrollHeight;
}

// IMPORTANT: Replace with your actual Gemini API Key
const GEMINI_API_KEY = 'YOUR_API_KEY';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-preview:generateContent?key=${GEMINI_API_KEY}`;

async function fetchFromGemini() {
  const prompt = `
    Find the top 3 trending movies currently available on OTT platforms (Netflix, Prime, Disney+, etc.).
    Return the data as a JSON array of objects. 
    Each object must have: "id" (number), "title" (string), "platform" (string), "genre" (string), "rating" (string).
    Return ONLY the JSON array, no markdown formatting or extra text.
  `;

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }]
      }]
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Gemini API call failed');
  }

  const data = await response.json();
  let text = data.candidates[0].content.parts[0].text;

  // Clean up potential markdown formatting if Gemini includes it
  text = text.replace(/```json|```/g, '').trim();

  return JSON.parse(text);
}

async function fetchTrendingMovies() {
  try {
    // Stage 1: Initiating search via LLM
    addLog('gemini_flash', 'Connecting to Gemini 3.1 Flash Lite...');
    await new Promise(r => setTimeout(r, 800));

    // Stage 2: Processing prompt
    addLog('llm_processing', 'Generating trending movie analysis from real-time indicators...');

    // Check if API key is set
    if (GEMINI_API_KEY === 'YOUR_API_KEY') {
      addLog('warning', 'Using fallback data. Please set your GEMINI_API_KEY in popup.js');
      const response = await fetch(moviesData);
      const movies = await response.json();
      renderMovies(movies);
    } else {
      const movies = await fetchFromGemini();
      addLog('system', 'Gemini successfully identified latest trends.');
      renderMovies(movies);
    }

    addLog('complete', 'Top 3 trending movies updated successfully.');
  } catch (error) {
    addLog('error', `Failed to fetch data: ${error.message}`);
    movieListEl.innerHTML = '<div class="loading">Error loading movies.</div>';
  }
}

function renderMovies(movies) {
  movieListEl.innerHTML = '';
  movies.slice(0, 3).forEach((movie, index) => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <div class="rank">#${index + 1}</div>
      <div class="movie-info">
        <h3>${movie.title} <span class="platform-tag">${movie.platform}</span></h3>
        <div class="meta">${movie.genre} • ⭐ ${movie.rating}</div>
      </div>
    `;
    movieListEl.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', fetchTrendingMovies);
