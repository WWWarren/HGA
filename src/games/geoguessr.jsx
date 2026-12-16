import { useState } from 'react';
import { TextInput } from "flowbite-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { Link } from "react-router";
import { Image } from '@imagekit/react';

import data from '../data/geoguessr.json';

function Geoguessr() {
    const [question, setQuestion] = useState(0);
    const [answerCheck, setAnswer] = useState('');
    const [answerValue, setAnswerValue] = useState('');

    library.add(fas);

    async function checkAnswer(e) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const getAnswer = formData.get('answer');
        const getQuestion = data.filter((d, i) => question === i);

        if (getQuestion[0].answer.toLowerCase() === getAnswer.toLowerCase()) {
            setQuestion(question + 1);
            setAnswer('');
            setAnswerValue('');
        } else {
            setAnswer('wrong');
        }
    }

    function renderVictory() {
        return (
            <div className="w-full h-full fixed top-0 left-0 z-50 flex items-center justify-center bg-gray-900/90 transition">
                <div className="position-absolute top-0 left-0 mx-4 bg-olive-200 text-slate-900 flex flex-col items-center justify-center gap-4 p-4 rounded animate-fade-down animate-once animate-duration-1000 animate-ease-in-out">
                    <h3 className="text-2xl font-bold">Congratulations!</h3>
                    <p>You have guessed all the locations</p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.4200099,-0.8926331</span></p>
                    <Link to="/" className="cursor-pointer p-2 border-green-500 border rounded-md inline-block">Return Home</Link>
                </div> 
            </div>
        )
    }
    
    return (
        <div>
            <div className="bg-gradient-to-br from-blue-300 to-blue-500 text-slate-900 py-8">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <Link to="/" className="mt-2 inline-block absolute left-2 top-0 text-xs">Return Home<FontAwesomeIcon icon="fa-solid fa-angle-right" /></Link>
                    <h2 className="text-2xl font-bold mb-2">Geoguessr</h2>
                    <p>25 Locations from places we've visited, stayed at, lived in or briefly passed.</p>
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 text-center">
                {
                    question === 25 ? (
                        renderVictory()
                    ) : (
                        <>
                            <form onSubmit={checkAnswer}>
                                <Image
                                    urlEndpoint="https://ik.imagekit.io/y9dys5l8o"
                                    src={data[question].image}
                                    alt={data[question].answer}
                                    className="mt-8 rounded-lg w-full h-auto mx-auto"
                                    responsive={false}
                                />
                                <TextInput className="mt-8 mb-4" name="answer" value={answerValue} onChange={(e) => setAnswerValue(e.target.value)} />
                                <>
                                    {
                                        answerCheck === 'wrong' &&
                                        <div className="my-2 text-red-400 text-xl animate-fade animate-once">Wrong Answer. Try Again.</div>
                                    }
                                </>
                                    <button type="submit" className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-blue-400 dark:text-slate-900 border-mauve-400">Submit Answer</button>
                            </form>
                            <div>
                                <div>Correct Answers</div>
                                <div>
                                    <span className="text-green-500">{question}</span> of 30
                                </div>
                            </div>
                        </>
                    )
                }
            </div>
        </div>
    )
};

export default Geoguessr