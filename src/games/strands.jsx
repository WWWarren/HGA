import { useState, useEffect, useRef } from 'react';
import { TextInput } from "flowbite-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { Link } from "react-router";

import data from '../data/strands.json';

function Strands() {
    const [selectedWord, setSelectedWord] = useState('');
    const [selectedLetters, setSelectedLetters] = useState([]);
    const [foundWords, setFoundWords] = useState([]);
    const [foundLetters, setFoundLetters] = useState([]);
    const [showAnswers, setShowAnswers] = useState(false);
    const [values, setValues] = useState(['s', 't', 'e', 'a', 'f', 'r', 'i', 'k', 'r', 'o', 'e', 'b', 'c', 'a', 'd', 'u', 'u', 's', 'c', 'r', 't', 'r', 'h', 'r', 'r', 'p', 'i', 'i', 'y', 'i', 'c', 't', 'z', 'z', 'k', 'o', 'a', 'e', 'n']);

    library.add(fas);

    const isDragging = useRef(false);
    const visited = useRef(new Set());
    
     const addLetters = (element) => {
        if (
            !element?.dataset?.letter ||
            visited.current.has(element)
        ) {
            return;
        }

        const index = element.dataset.index;
        console.log(index);

        // Prevent selecting same letter twice
        if (visited.current.has(index)) {
            return;
        }

        visited.current.add(index)

        setSelectedLetters(prev => [...prev, index]);
        setSelectedWord(prev => prev + element.dataset.letter);
    };

    const handlePointerDown = (e) => {
        isDragging.current = true;

        visited.current.clear();
        setSelectedWord('');
        setSelectedLetters([]);

        addLetters(e.target);
    };

    const handlePointerMove = (e) => {
        if (!isDragging.current) return;

        const element = document.elementFromPoint(
            e.clientX,
            e.clientY
        );

        addLetters(element);
    };

    const handlePointerUp = () => {
        if (!isDragging.current) return;

        isDragging.current = false;

        const word = selectedWord.toUpperCase();

        const isValidWord = data.some(
            item => item.toUpperCase() === word
        );

        const alreadyFound = foundWords.includes(word);

        if (isValidWord && !alreadyFound) {
            setFoundWords(prev => [...prev, word]);
            setFoundLetters(prev => [...prev, ...selectedLetters]);
            setSelectedLetters([]);
        } else if (!isValidWord) {
            setSelectedLetters([]);
        }

        visited.current.clear();
    };

    function renderSuccess() {
        return (
            <div>
                <div className="mb-4 cursor-pointer p-2 border-green-500 border rounded-md inline-block" onClick={() => setShowAnswers(!showAnswers)}>Show Answers {showAnswers ? <FontAwesomeIcon icon="fa-solid fa-angle-down" /> : <FontAwesomeIcon icon="fa-solid fa-angle-up" />}</div>
                <div className={`${showAnswers ? 'h-0 overflow-hidden opacity-0 invisible transition-all' : 'h-auto opacity-100 visible transition-all'}`}>
                    {
                        foundWords.map((s, i) => (
                                <div key={i} className="bg-green-500 text-slate-900 p-2 rounded-lg mb-4">
                                    <div className="title w-full font-bold">{s}</div>
                                </div>
                            )
                        )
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
                    <p>You have matched all the strands</p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.4200099,-0.8926331</span></p>
                    <Link to="/" className="cursor-pointer p-2 border-green-500 border rounded-md inline-block">Return Home</Link>
                </div> 
            </div>
        )
    }

    return (
        <div className="max-w-5xl mx-auto px-4 text-center">
            <Link to="/" className="mt-2 inline-block absolute left-2 top-0"><FontAwesomeIcon icon="fa-solid fa-house-chimney-window" /></Link>
            <h2 className="text-2xl font-bold mb-2 mt-8">Strands</h2>
            <p className="mb-2">Find the words below. Think outside the box.</p>
            <p className="mb-8">Clue - <FontAwesomeIcon icon="fa-solid fa-pizza-slice" /></p>
            <>
                {
                    foundWords.length > 0 && (
                        renderSuccess()
                    )
                }
            </>
            <hr />
            <div 
                className="grid grid-cols-4 md:grid-cols-8 gap-3 my-8 py-4 strands-grid" 
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                style={{ touchAction: 'none' }}
            >
                {
                    values.map((v, i) => (
                        <div 
                            className={`flex items-center justify-center w-full h-[40px] ${v} text-slate-900 rounded-lg ${
                                    selectedLetters.includes(String(i))
                                        ? 'selected'
                                        : ''
                                } ${
                                  foundLetters.includes(String(i))
                                    ? 'complete'
                                    :  ''
                                }`}
                            key={i} 
                            data-letter={v}
                            data-index={i}
                        >
                        </div>
                    ))
                }
                <div className="flex items-center justify-center w-full h-[40px] rounded-lg"><FontAwesomeIcon icon="fa-solid fa-heart" /></div>
            </div>
            <>
                {
                    foundWords.length === 6 && (
                        renderVictory()
                    )
                }
            </>
        </div>
    )
}

export default Strands;