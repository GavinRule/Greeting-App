import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const greetings = [
  `Hello, ${name}! 👋`,
  `Hey there, ${name}! How's it going? 😊`,
  `Welcome, ${name}! Great to see you! 🎉`,
  `Greetings, ${name}! Hope you're having a wonderful day! 🌟`,
  `What's up, ${name}?! 🤙`,
  `Howdy, ${name}! 🤠`,
  `Good to see you, ${name}! 😄`,
  `Yo, ${name}! You're looking great today! 💪`,
  `Salutations, ${name}! 🎩`,
  `Ahoy, ${name}! ⚓`,
];

  const handleClick = () => {
    if (name.trim()){
      setGreeting(greetings[Math.floor(Math.random() * greetings.length)]);
    } else {
      setGreeting('Please enter your name to receive a greeting.');
    }
  };

    const handleClear = () => {
    setName('');
    setGreeting('');
  };

  return (
  <div className="bg-gray-900 min-h-screen flex px-4 items-center justify-center">
  <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md text-center">
    <h1 className="text-2xl font-bold mb-4 text-white">Greeting App</h1>
    <input
      type="text"
      placeholder="Enter your name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-md p-2 w-full mb-4"
    />
    <button onClick={handleClick} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition mx-2">
      Greet Me
    </button>
    <button onClick={() => { setName(''); setGreeting(''); }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition">
      Clear
    </button>
    {greeting && <p className="text-lg font-medium text-gray-300 mt-4">{greeting}</p>}
  </div>
</div>
  )
}

export default App
