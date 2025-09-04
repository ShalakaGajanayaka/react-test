import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';
import { useEffect, useState } from 'react';

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const fruits = [
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Mango' },
    { id: 3, name: 'Banana' },
    { id: 4, name: 'Orange' }
  ];

  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  useEffect(() => {
    console.log('Component rendered or count changed!');
    document.title = `You clicked ${count} times`;
  }, [count]);

  // Handling Forms & Controlled Components - Start
  const [todos, setTodos] = useState(['Learn React', 'Build an App']);
  const [inputValue, setInputValue] = useState(''); // 1. input එකටම කියලා state එකක් හදනවා

  function handleInputChange(event) {
    // 2. user type කරන හැම අකුරක් ගානෙම state එක update කරනවා
    setInputValue(event.target.value);
  }

  function handleAddTodo() {
    if (inputValue.trim() !== '') { // 3. හිස් තැණ් විතරක් add කරන එක නවත්තනවා
      setTodos([...todos, inputValue]);
      setInputValue(''); // 4. add කරාට පස්සෙ input box එක හිස් කරනවා
    }
  }
  // Handling Forms & Controlled Components - End

  return (
    <div className="App">

      // Handling Forms & Controlled Components
      <header className='App-header'>
        <h1>My Todo List</h1>

        <input type='text' value={inputValue} onChange={handleInputChange} />
        <button onClick={handleAddTodo}>Add Todo</button>

        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      </header>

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

      // Rendering List
      <header className='App-header'>
        <h1>මගේ කැමතිම පළතුරු</h1>
        <ul>
          {fruits.map(fruit => (
            <li key={fruit.id}>
              {fruit.name}
            </li>
          ))}
        </ul>
      </header>

      // Conditional Rendering
      <header className='App-header'>
        {/* ක්‍රමය 1: Ternery Operator (? :) */}
        <h1>{isLoggedIn ? 'Welcome Back, User!' : 'Please Log In!'}</h1>
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>

        {/* ක්‍රමය 2: Logical && Operator */}
        {/* isLoggedIn true නම් විතරක් මේ message එක පෙන්නනවා. */}
        {isLoggedIn && <p>You have 5 new messages.</p>}
      </header>

      // useEffect
      <header className='App-header'>
        <h1>useEffect Hook</h1>
        <p>You clicked {count} times</p>
        <button onClick={() => { setCount(count + 1) }}>Click Me</button>
      </header>


    </div>
  );
}

export default App;
