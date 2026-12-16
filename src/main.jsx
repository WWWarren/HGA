import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { createTheme, ThemeProvider } from "flowbite-react";

import App from './App.jsx';
import Connections from './games/connections';
import Wordle from './games/wordle';
import Quiz from './games/quiz';
import Geoguessr from './games/geoguessr';
import Strands from './games/strands';

const root = document.getElementById("root");

const customTheme = createTheme({
  textInput: {
    base: "w-full",
    field: {
      base: "rounded-lg border",
      input: {
        base: "px-3 py-2 uppercase font-semibold",
        colors: {
          gray: "dark:border-mauve-400 dark:bg-olive-200 dark:text-slate-900",
        },
      },
    },
  },
  select: {
    base: "",
    field: {
      select: {
        colors: {
          gray: "dark:border-mauve-400 dark:bg-olive-200 dark:text-slate-900 font-semibold",
        }
      }
    },
  }
});

ReactDOM.createRoot(root).render(
  <ThemeProvider theme={customTheme}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="connections" element={<Connections />} />
        <Route path="wordle" element={<Wordle />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="geoguessr" element={<Geoguessr />} />
        <Route path="strands" element={<Strands />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
);
