import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';
import { useState } from 'react';

function App() {

  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  return (
    <div className="App">
      // props
      <header className="App-header">
        <h1>Hello, මගේ පළවෙනි React App එක!</h1>
        <p>මම React ඉගෙන ගන්නවා.</p>

        <Greeting name="Shalika" />
        <Greeting name="Ruwan" />
      </header>

      // state
      <header className="App-header">
        <h1>Counter App</h1>
        <p>ඔයා {count} වතාවක් click කරා.</p>
        <button onClick={increaseCount}>Click Me</button>
      </header>
    </div>
  );
}

export default App;
