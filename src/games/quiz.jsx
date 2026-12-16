import { useState } from "react";
import { Select, TextInput, RangeSlider } from "flowbite-react";
import { Link } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'

import data from '../data/quiz.json';


function Quiz() {
    const [question, setQuestion] = useState(0);
    const [answerCheck, setAnswer] = useState('');
    const [sliderValue, setSliderValue] = useState(null);
    const [textValue, setTextValue] = useState('');

    library.add(fas);

    async function checkAnswer(e) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const getAnswer = formData.get('answer');
        const getQuestion = data.filter((d, i) => question === i);

        if (getQuestion[0].answer.toLowerCase() == getAnswer.toLowerCase()) {
            setQuestion(question + 1);
            setAnswer('');
            setSliderValue(null);
            setTextValue('');
        } else {
            setAnswer('wrong');
        };
    }

    function renderVictory() {
        return (
            <div className="w-full h-full fixed top-0 left-0 z-50 flex items-center justify-center bg-gray-900/90 transition">
                <div className="position-absolute top-0 left-0 mx-4 bg-olive-200 text-slate-900 flex flex-col items-center justify-center gap-4 p-4 rounded animate-fade-down animate-once animate-duration-1000 animate-ease-in-out">
                    <h3 className="text-2xl font-bold">Congratulations!</h3>
                    <p>You have completed the quiz</p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.4200099,-0.8926331</span></p>
                    <Link to="/" className="cursor-pointer p-2 border-green-500 border rounded-md inline-block">Return Home</Link>
                </div> 
            </div>
        )
    }
    
    return (
        <div>
            <div className="bg-gradient-to-br from-violet-300 to-violet-500 text-slate-900 py-8">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <Link to="/" className="mt-2 inline-block absolute left-2 top-0 text-xs">Return Home<FontAwesomeIcon icon="fa-solid fa-angle-right" /></Link>
                    <h2 className="text-2xl font-bold mb-2">2026 Quiz</h2>
                    <p>30 Questions, 3 Topics. All from 2026.</p>
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 text-center">
                <>
                    {
                        question === 30 ? (
                            renderVictory()
                        ) : (
                            <div className="mt-8">
                                <form onSubmit={checkAnswer}>
                                    <p className="text-sm mb-8">Topic: <strong>{data[question].group}</strong></p>
                                    <p className="text-xl">{data[question].question}</p>
                                    <>
                                        {
                                            data[question].type === 'text' &&
                                            <TextInput className="mt-8 mb-4" name="answer" value={textValue} onChange={(e) => setTextValue(e.target.value)} />
                                        }
                                    </>
                                    <>
                                        {
                                            data[question].type === 'dropdown' &&  
                                            <Select className="mt-8 mb-4" name="answer">
                                                <option value=''>Select from list below</option>
                                                {
                                                    data[question].options.map(o => (
                                                        <option value={o} key={o}>{o}</option>
                                                    ))
                                                }
                                            </Select >
                                        }
                                    </>
                                    <>
                                        {
                                            data[question].type === 'slider' &&
                                            <div className="relative">
                                                <RangeSlider className="mt-4" sizing="md" name="answer" min={data[question].options.rangeMin} max={data[question].options.rangeMax} step={data[question].options.increments} onInput={(e) => setSliderValue(e.target.value)} />
                                                <div className="flex justify-between items-center mt-2">
                                                    <span className="text-sm text-body">{data[question].options.rangeMin}</span>
                                                    <span className="text-sm text-body">{sliderValue}</span>
                                                    <span className="text-sm text-body">{data[question].options.rangeMax}</span>
                                                </div>
                                            </div>
                                        }
                                    </>
                                    <>
                                        {
                                            answerCheck === 'wrong' &&
                                            <div className="my-2 text-red-400 text-xl animate-fade animate-once">Wrong Answer. Try Again.</div>
                                        }
                                    </>
                                    <button type="submit" className="cursor-pointer text-sm font-semibold my-4 py-1.5 px-10 rounded-lg border-1 mx-auto bg-violet-400 dark:text-slate-900 border-mauve-400">Submit Answer</button>
                                </form>
                                <div>
                                    <div>Correct Answers</div>
                                    <div>
                                        <span className="text-green-500">{question}</span> of 30
                                    </div>
                                </div>
                            </div>
                        )
                    }
                </>
            </div>
        </div>
    )
};

export default Quiz