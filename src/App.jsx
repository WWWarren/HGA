import { Link } from "react-router";

import './App.css'

function App() {
  return (
    <div className="max-w-5xl mx-auto px-4 text-center">
      <h1 className="text-2xl font-bold mb-2 mt-8">Welcome to<br />Hannah's Game App!</h1>
      <p className="mb-2">Choose a game to play below.<br />Each game comes with a prize.</p>
      <p className="mb-8">These games are designed to test you. Good luck.</p>
      <hr />
      <div className="mt-8">
        <Link to="/connections" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 p-4">
          <div className="text-2xl font-bold">Connections</div>
          <p>Prize: Overnight stay in London</p>
        </Link>
        <Link to="/wordle" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 p-4">
          <div className="text-2xl font-bold">Wordle</div>
          <p>Prize: Hannah Day</p>
        </Link>
        <Link to="/quiz" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 p-4">
          <div className="text-2xl font-bold">2026 Quiz</div>
          <p>Prize: Visit to Planetarium</p>
        </Link>
        <Link to="/geoguessr" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 p-4">
          <div className="text-2xl font-bold">Geoguessr</div>
          <p>Prize: Roadtrip of your choice</p>
        </Link>
        <Link to="/strands" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 p-4">
          <div className="text-2xl font-bold">Strands</div>
          <p>Prize: 3 Course meal at restaurant or home</p>
        </Link>
      </div>
    </div>
  )
}

export default App
