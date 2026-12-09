import { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { Link } from "react-router";

import data from '../data/wordle.json';

function Wordle() {
    const [guess, setGuess] = useState('');
    const [list, setList] = useState([]);
    const [success, SetSuccess] = useState(false);

    library.add(fas);

    // Focus on guess bar on load
    const guessDiv = useRef(null);
    useEffect(() => {
        if (guessDiv.current) {
        guessDiv.current.focus();
        }
    }, []);

    function guessPhrase(e) {
        if (e.key.length === 1) {
            const nextGuess = guess + e.key;
            const removeSpaces = nextGuess.replace(/\s+/g, '');

            if (removeSpaces.length === 17) {
                checkGuess(removeSpaces);
            } else {
                setGuess(nextGuess);
            }
        } else if (e.key === 'Backspace') {
            setGuess(guess.slice(0, -1));
        }
    }

    function checkGuess(g) {
        let arr = [];
        let answer = data[0].values;
        answer = answer.toLowerCase();
        answer = answer.replace(/\s+/g, '');
        
        // Check for right letters
        const letterAnswer = answer.split('').sort().join('');
        let newGuess = g.split('').sort().join('');

        newGuess.split('').forEach((n) => {
            letterAnswer.split('').some((a) => {
                if (n === a) {
                    return arr = [...arr, 'mid']
                }
            })
        });

        // Check for right order
        g.split('').forEach((n, i) => {
            answer.split('').some((a, k) => {
                if (n === a && i === k) {
                    console.log(n,a,i,k);
                    return arr = [...arr, 'correct']
                }
            })
        })

        const correctOrder = arr.filter(x => x === "correct").length;
        const correctLetter = arr.filter(x => x === "mid").length;

        if (correctOrder === 17) {
            SetSuccess(true);
        } else {
            setList([...list, {correctOrder, correctLetter: correctLetter - correctOrder, incorrect: 17 - correctLetter}]);
            setGuess('')
        }
    }

    function renderVictory() {
        return (
            <div className="w-full h-full fixed top-0 left-0 z-50 flex items-center justify-center bg-gray-900/90 transition">
                <div className="position-absolute top-0 left-0 mx-4 bg-olive-200 text-slate-900 flex flex-col items-center justify-center gap-4 p-4 rounded animate-fade-down animate-once animate-duration-1000 animate-ease-in-out">
                    <h3 className="text-2xl font-bold">Congratulations!</h3>
                    <p>You have guessed the correct phrase - <span className="font-bold">{data[0].values}</span></p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.4200099,-0.8926331</span></p>
                    <Link to="/" className="cursor-pointer p-2 border-green-500 border rounded-md inline-block">Return Home</Link>
                </div> 
            </div>
        )
    }

    return (
        <div className="max-w-5xl mx-auto px-4 text-center">
            <Link to="/" className="mt-2 inline-block absolute left-2 top-0"><FontAwesomeIcon icon="fa-solid fa-house-chimney-window" /></Link>
            <h2 className="text-2xl font-bold mb-2 mt-8">Wordle</h2>
            <p className="mb-4">Guess the phrase below.<br />The length is 17 letters.<br />You have unlimited guesses.</p>
            <p className="mb-8"><span className="text-green-500">Green</span> - correct letter and location.<br /><span className="text-amber-400">Yellow</span> - correct letter but incorrect location.</p>
            <hr />
            <div ref={guessDiv} tabIndex="0" onKeyDown={guessPhrase} className="block h-[60px] w-full max-w-1xl p-4 mt-8 bg-slate-100 text-slate-900 text-xl rounded-md">{guess}</div>
            {
                list.map((l, i) => (
                    <div key={i} className="flex gap-4 mt-4">
                        {
                            Array.from({ length: l.correctOrder }).map((_, i) => (
                                <div key={i} className="inline-block w-[40px] h-[40px] bg-green-500 rounded-md"></div>
                            ))
                        }
                        {
                            Array.from({ length: l.correctLetter }).map((_, i) => (
                                <div key={i} className="inline-block w-[40px] h-[40px] bg-amber-400 rounded-md"></div>
                            ))
                        }
                        {
                            Array.from({ length: l.incorrect }).map((_, i) => (
                                <div key={i} className="inline-block w-[40px] h-[40px] bg-red-400 rounded-md"></div>
                            ))
                        }
                    </div>
                ))
            }
            <>
                {
                    success && (
                        renderVictory()
                    )
                }
            </>
        </div>
    )
};

export default Wordle;