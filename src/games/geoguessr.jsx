import { useState, useEffect } from "react";
import { Select, TextInput, RangeSlider } from "flowbite-react";
import { Link } from "react-router";

import data from '../data/quiz.json';


function Geoguessr() {
    const [question, setQuestion] = useState(0);
    const [answerCheck, setAnswer] = useState('');
    const [sliderValue, setSliderValue] = useState(null);
    const [success, setSuccess] = useState(false);

    function checkAnswer(formData) {
        // Get answer
        const getAnswer = formData.get('answer');
        // Get question
        const getQuestion = data.filter((d, i) => question === i);

        if (getQuestion[0].answer.toLowerCase() == getAnswer.toLowerCase()) {
            setQuestion(question + 1);
            setAnswer('');
            setSliderValue(null);
        } else {
            setAnswer('wrong');
        };
    }

    function renderVictory() {
        return (
            <div className="w-full h-full fixed top-0 left-0 z-50 flex items-center justify-center bg-gray-900/90 transition">
                <div className="position-absolute top-0 left-0 bg-olive-200 text-slate-900 flex flex-col items-center justify-center gap-4 p-4 rounded animate-fade-down animate-once animate-duration-1000 animate-ease-in-out">
                    <h3 className="text-2xl font-bold">Congratulations!</h3>
                    <p>You have completed the quiz</p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.4200099,-0.8926331</span></p>
                    <Link to="/" className="cursor-pointer p-2 border-green-500 border rounded-md inline-block">Return Home</Link>
                </div> 
            </div>
        )
    }
    
    useEffect(() => {
        if (question === 1) {
            setSuccess(true);
        }
    }, [question])
    
    return (
        <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-2 mt-4">2026 Quiz</h2>
            <p className="mb-4">30 Questions, 3 Topics. All from 2026.</p>
            <hr />
            <div className="mt-4">
                <form action={checkAnswer}>
                    <p className="text-sm mb-4">Topic: <strong>{data[question].group}</strong></p>
                    <p className="text-xl">{data[question].question}</p>
                    <>
                        {
                            data[question].type === 'text' &&
                            <TextInput className="mt-4" name="answer" />
                        }
                    </>
                    <>
                        {
                            data[question].type === 'dropdown' &&  
                            <Select className="mt-4" name="answer">
                                <option value=''>--- Select from list below ---</option>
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
                            <div className="my-4 text-red-400 text-xl">Wrong Answer. Try Again.</div>
                        }
                    </>
                    <input type="submit" className="rounded block p-2 my-4 bg-olive-200 text-slate-900 mx-auto cursor-pointer" value="Submit Answer" />
                </form>
                <div>
                    <div>Correct Answers</div>
                    <div>
                        <span className="text-green-500">{question}</span> of 30
                    </div>
                </div>
            </div>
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

export default Geoguessr