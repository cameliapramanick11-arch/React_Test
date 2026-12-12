import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="container">
      <section className="card">
        <p className="tag">REACT BASICS</p>
        <h1>Hello, React! 👋</h1>
        <p className="description">
          This is a small React app. Click the button to test state and events.
        </p>

        <div className="counter">{count}</div>
        <button onClick={() => setCount(count + 1)}>
          Click me
        </button>
        <button className="reset" onClick={() => setCount(0)}>
          Reset
        </button>

        <p className="note">You have clicked the button {count} time(s).</p>
      </section>
    </main>
  );
}

export default App;
