import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import App from './App.jsx';
import Connections from './games/connections';
import Wordle from './games/wordle';
import Quiz from './games/quiz';
import Geoguessr from './games/geoguessr';
import Strands from './games/strands';

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="connections" element={<Connections />} />
      <Route path="wordle" element={<Wordle />} />
      <Route path="quiz" element={<Quiz />} />
      <Route path="geoguessr" element={<Geoguessr />} />
      <Route path="strands" element={<Strands />} />
    </Routes>
  </BrowserRouter>,
);
