import { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({
    favoriteMovie: '',
    mood: '',
    vibe: '',
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const isValid = Object.values(form).every((v) => v.trim() !== '');

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    console.log('submitted');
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

          <button type="submit" disabled={!isValid}>Let's Go</button>
        </form>
      </div>
    </div>
  );
}

export default App;
