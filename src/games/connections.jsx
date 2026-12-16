import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { Link } from "react-router";

import data from '../data/connections.json';

function Connections() {
    const [success, setSuccess] = useState([]);
    const [wrong, setWrongGuess] = useState({});
    const [guess, setGuess] = useState([]);
    const [values, setValues] = useState([]);
    const [showAnswers, setShowAnswers] = useState(false);

    library.add(fas);

    useEffect(() => {
        function initConnections() {
            let values = []
            data.forEach(d => {
                d['values'].forEach(v => {
                    values.push(v);
                })
            })

            // Randomise the values so they are not in order
            const shuffle = (array) => { 
                for (let i = array.length - 1; i > 0; i--) { 
                    const j = Math.floor(Math.random() * (i + 1)); 
                    [array[i], array[j]] = [array[j], array[i]]; 
                } 
                return array; 
            }; 
            values = shuffle(values);

            setValues(values)
        }

        initConnections();
    }, []);

    useEffect(() => {
        if (guess.length === 4) {
            function checkGuesses() {
                const check = data.filter(d => {
                    const a = [...d.values].sort().toString();
                    const b = [...guess].sort().toString();

                    return a === b
                });

                // Set correct or wrong answers
                if (check.length > 0) {
                    setSuccess((currentSuccess) => [check[0], ...currentSuccess]);
                    window.scroll(0, 0);
                    setShowAnswers(true);
                } else {
                    setWrongGuess(() => ({status: true, guesses: guess}));
                }

                // Reset guesses
                setGuess([]);
            }

            checkGuesses();
        }
    }, [guess]);

    function setConnection(connection) {
        setShowAnswers(false);
        // Make sure no guesses over 4
        if (guess.length < 4) { 
            setWrongGuess({})
            setGuess([...guess, connection]) 
        };

        // Remove connection if already selected
        if (guess.filter(g => g === connection).length > 0) {
            setGuess(guess.filter(g => g !== connection))
        }
    }

    function renderSuccess() {
        return (
            <div>
                <div className="cursor-pointer p-2 mt-4 border-mauve-400 bg-olive-200 font-semibold border rounded-lg inline-block" onClick={() => setShowAnswers(!showAnswers)}>Show Answers {showAnswers ? <FontAwesomeIcon icon="fa-solid fa-angle-down" /> : <FontAwesomeIcon icon="fa-solid fa-angle-up" />}</div>
                <div className={`${!showAnswers ? 'h-0 overflow-hidden opacity-0 invisible transition-all' : 'h-auto opacity-100 visible transition-all'}`}>
                    {
                        success.map((s, i) => {
                            const connections = s.values.map((v) => (
                                <div key={v} className="">{v}</div>
                            ))
                            return (
                                <div key={`${i}-${success}`} className={`bg-olive-200 text-slate-900 border border-mauve-400 p-2 rounded-lg mt-4
                                    ${i === 0 ? 'animate-fade animate-once animate-delay-[10ms]' : ''}
                                `}>
                                    <div className="title w-full font-bold">{s.name}</div>
                                    <div className="flex flex-wrap items-center justify-center gap-4">
                                        {connections}
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        )
    }

    function renderVictory() {
        return (
            <div className="w-full h-full fixed top-0 left-0 z-50 flex items-center justify-center bg-gray-900/90 transition">
                <div className="position-absolute top-0 left-0 mx-4 bg-olive-200 text-slate-900 flex flex-col items-center justify-center gap-4 p-4 rounded animate-fade-down animate-once animate-duration-1000 animate-ease-in-out">
                    <h3 className="text-2xl font-bold">Congratulations!</h3>
                    <p>You have found all the connections.</p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.5136962,-0.1275142</span></p>
                    <Link to="/" className="cursor-pointer p-2 border-green-500 border rounded-lg inline-block">Return Home</Link>
                </div> 
            </div>
        )
    }

    return (
        <div>
            <div className="bg-gradient-to-br from-emerald-300 to-emerald-500 text-slate-900 py-8">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <Link to="/" className="mt-2 inline-block absolute left-2 top-0 text-xs">Return Home<FontAwesomeIcon icon="fa-solid fa-angle-right" /></Link>
                    <h2 className="text-2xl font-bold mb-2">Connections</h2>
                    <p>Select 4 items that you think are connected.</p>
                    <>
                        {
                            success.length > 0 && (
                                renderSuccess()
                            )
                        }
                    </>
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 text-center">
                <div className="grid grid-cols-4 md:grid-cols-8 gap-3 my-8">
                    {
                        values.map((v, i) => {
                            // Check connection status
                            const isActive = (guess.length > 0 && guess.filter(g => g === v));
                            const isSuccess = (success.length > 0 && success.filter(s => {
                                return s.values.filter(vv => vv === v).length > 0;
                            }));
                            const isWrong = (wrong.status === true && wrong.guesses.filter(w => w === v));

                            return (
                                <div 
                                    key={i} 
                                    onClick={(e) => setConnection(v, e)}
                                    className={`block px-1 h-20 border border-mauve-400 rounded-lg cursor-pointer bg-olive-200 text-slate-900 font-semibold hover:bg-gray-100 hover:shadow-md transition flex items-center justify-center ${isActive.length > 0 ? 'bg-amber-400!' : ''} ${isSuccess.length > 0 ? 'hidden' : ''}${isWrong.length > 0 ? 'bg-red-400' : ''}`}
                                >
                                    {v}
                                </div>
                            )
                        }) 
                    }
                </div>
            </div>
            <>
                {
                    success.length === data.length && (
                        renderVictory()
                    )
                }
            </>
        </div>
    )
}

export default Connections;