import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Hello, මගේ පළවෙනි React App එක!</h1>
        <p>මම React ඉගෙන ගන්නවා.</p>

        <Greeting name="Shalika" />
        <Greeting name="Ruwan" />
      </header>
    </div>
  );
}

export default App;
