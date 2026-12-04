import { Link } from "react-router";

import './App.css'

import Connections from './games/connections';
import Wordle from './games/wordle';
import Quiz from './games/quiz';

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
