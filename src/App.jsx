import { Link } from "react-router";

import './App.css'

function App() {
  return (
    <>
      <Link to="/connections">Connections</Link>
      <Link to="/wordle">Wordle</Link>
      <Link to="/quiz">Quiz</Link>
      <Link to="/geoguessr">Geoguessr</Link>
    </>
  )
}

export default App
