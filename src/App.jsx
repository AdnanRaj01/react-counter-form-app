import { useState } from "react";
import "./App.css";

function App() {
  // Counter State
  const [count, setCount] = useState(0);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name}\nEmail: ${email}`);
    setName("");
    setEmail("");
  };

  return (
    <div className="app">
      <h1 className="title">
        <i className="fas fa-react"></i> React Mini App
      </h1>

      {/* Counter Card */}
      <div className="card">
        <h2>
          <i className="fas fa-calculator"></i> Counter
        </h2>
        <p className="count">{count}</p>

        <div className="btn-group">
          <button className="btn primary" onClick={() => setCount(count + 1)}>
            <i className="fas fa-plus"></i> Increment
          </button>
          <button className="btn danger" onClick={() => setCount(count - 1)}>
            <i className="fas fa-minus"></i> Decrement
          </button>
          <button className="btn secondary" onClick={() => setCount(0)}>
            <i className="fas fa-undo"></i> Reset
          </button>
        </div>
      </div>

      {/* Form Card */}
      <div className="card">
        <h2>
          <i className="fas fa-user"></i> User Form
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <i className="fas fa-user icon"></i>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <i className="fas fa-envelope icon"></i>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="btn submit" type="submit">
            <i className="fas fa-paper-plane"></i> Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
