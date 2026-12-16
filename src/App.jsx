import { Link } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'

import './App.css'

library.add(fas)

function App() {
  return (
      <div className="max-w-5xl mx-auto px-4 text-center">
      <h1 className="text-2xl mb-2 mt-8">Welcome to<br /><span className="font-bold">Hannah's Game App!</span></h1>
      <p className="mb-2">Choose a game to play below.<br />Each game comes with a prize.</p>
      <p className="mb-8">These games are designed to test you. Good luck.</p>
      <hr />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
        <Link to="/connections" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 border-3 border-mauve-400">
          <div className="h-[90px] flex items-center justify-center bg-gradient-to-br from-emerald-300 to-emerald-500 rounded-t-sm text-olive-200 text-5xl">
            <FontAwesomeIcon icon="fa-solid fa-grip" />
          </div>
          <div className="text-2xl font-bold pt-4 pb-2">Connections</div>
          <p>Prize: Overnight stay in London</p>
          <button className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-emerald-400 dark:text-slate-900 border-mauve-400">Play</button>
        </Link>
        <Link to="/wordle" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 border-3 border-mauve-400">
          <div className="h-[90px] flex items-center justify-center bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-t-sm text-olive-200 text-5xl">
            <FontAwesomeIcon icon="fa-solid fa-spell-check" />
          </div>
          <div className="text-2xl font-bold pt-4 pb-2">Wordle</div>
          <p>Prize: Hannah Day</p>
          <button className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-yellow-400 dark:text-slate-900 border-mauve-400">Play</button>
        </Link>
        <Link to="/quiz" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 border-3 border-mauve-400">
          <div className="h-[90px] flex items-center justify-center bg-gradient-to-br from-violet-300 to-violet-500 rounded-t-sm text-olive-200 text-5xl">
            <FontAwesomeIcon icon="fa-solid fa-calendar" />
          </div>
          <div className="text-2xl font-bold pt-4 pb-2">2026 Quiz</div>
          <p>Prize: Visit to Planetarium</p>
          <button className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-violet-400 dark:text-slate-900 border-mauve-400">Play</button>
        </Link>
        <Link to="/geoguessr" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 border-3 border-mauve-400">
          <div className="h-[90px] flex items-center justify-center bg-gradient-to-br from-blue-300 to-blue-500 rounded-t-sm text-olive-200 text-5xl">
            <FontAwesomeIcon icon="fa-solid fa-earth-europe" />
          </div>
          <div className="text-2xl font-bold pt-4 pb-2">Geoguessr</div>
          <p>Prize: Roadtrip of your choice</p>
          <button className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-blue-400 dark:text-slate-900 border-mauve-400">Play</button>
        </Link>
        <Link to="/strands" className="block mb-4 rounded-lg bg-olive-200 text-slate-900 border-3 border-mauve-400">
          <div className="h-[90px] flex items-center justify-center bg-gradient-to-br from-red-300 to-red-500 rounded-t-sm text-olive-200 text-5xl">
            <FontAwesomeIcon icon="fa-solid fa-diagram-project" />
          </div>
          <div className="text-2xl font-bold pt-4 pb-2">Strands</div>
          <p>Prize: 3 Course meal at restaurant or home</p>
          <button className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-red-400 dark:text-slate-900 border-mauve-400">Play</button>
        </Link>
      </div>
      </div>
  )
}

export default App
