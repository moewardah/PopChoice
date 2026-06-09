import './App.css';
import { useState } from 'react';
import { groq, jina, supabase } from './lib/config';

function App() {
  const [form, setForm] = useState({
    favoriteMovie: '',
    mood: '',
    vibe: '',
  });
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const isValid = Object.values(form).every((v) => v.trim() !== '');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setAnswer('');
    try {
      const userInputText = `favorite movie: ${form.favoriteMovie}. mood: ${form.mood}. vibe: ${form.vibe}`;
      const firstMatch = await findMovie(userInputText);
      console.log(firstMatch);
      await generateNaturalResponse(userInputText, firstMatch.description);
    } catch (error) {
      console.log('error:', error.message);
    } finally {
      setLoading(false);
    }
  }

  async function findMovie(userInputText) {
    const userInputEmbedding = await embedUserInput(userInputText);
    const result = await searchMovies(userInputEmbedding);
    return result[0];
  }

  async function embedUserInput(input) {
    const response = await jina.embeddings.create({
      model: import.meta.env.VITE_JINA_MODEL,
      input,
    });
    return response.data[0].embedding;
  }

  async function searchMovies(inputEmbedding) {
    const { data, error } = await supabase.rpc('match_movies', {
      query_embedding: inputEmbedding,
      match_threshold: 0.4,
      match_count: 1,
    });
    if (error) throw new Error(error.message);
    return data; // [{ id, description, similarity }]
  }

  async function generateNaturalResponse(query, match) {
    const response = await groq.chat.completions.create({
      model: import.meta.env.VITE_AI_MODEL,
      messages: [
        {
          role: 'system',
          content: `You are a movie recommendation assistant!
          The user will describe their favorite movie, current mood, and vibe as a single string.
          You will also receive a matched recommendation from a database based on their input.
          The movie has already been chosen: ${match}.
          Your only job is to present it naturally, briefly explaining why it fits the user's mood and vibe.
           Be concise. You are not responsible for finding a fit, the match has already been give to you`,
        },
        {
          role: 'user',
          content: query,
        },
      ],
    });
    setAnswer(response.choices[0].message.content);
  }

  return (
    <div className="app">
      <div className="container">
        <header>
          <span className="popcorn">🍿</span>
          <h1>PopChoice</h1>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>What's your favorite movie and why?</label>
            <textarea
              name="favoriteMovie"
              value={form.favoriteMovie}
              onChange={handleChange}
              placeholder="The Shawshank Redemption&#10;Because it taught me to never give up hope no matter how hard life gets"
              rows={4}
            />
          </div>

          <div className="field">
            <label>Are you in the mood for something new or a classic?</label>
            <textarea
              name="mood"
              value={form.mood}
              onChange={handleChange}
              placeholder="I want to watch movies that were released after 1990"
              rows={3}
            />
          </div>

          <div className="field">
            <label>
              Do you wanna have fun or do you want something serious?
            </label>
            <textarea
              name="vibe"
              value={form.vibe}
              onChange={handleChange}
              placeholder="I want to watch something stupid and fun"
              rows={3}
            />
          </div>

          <button type="submit" disabled={!isValid || loading}>
            {loading ? 'Finding your movie…' : "Let's Go"}
          </button>
        </form>

        {(loading || answer) && (
          <div className="result">
            <p className="result-label">Your pick</p>
            {loading ? (
              <div className="result-skeleton" />
            ) : (
              <p className="result-content">{answer}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
