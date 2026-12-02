import { useState } from "react";
import { Select, TextInput, RangeSlider } from "flowbite-react";

import data from '../data/quiz.json';


function Quiz() {
    const [question, setQuestion] = useState(0);
    const [answerCheck, setAnswer] = useState('');
    const [success, setSuccess] = useState(false);

    function checkAnswer(formData) {
        // Get answer
        const getAnswer = formData.get('answer');

        // Get question
        const getQuestion = data.filter((d, i) => question === i);

        if (getQuestion[0].answer === getAnswer) {
            setQuestion(question + 1);
            setAnswer('');
        } else {
            setAnswer('wrong');
        };
    }

    function renderVictory() {
        return (
            <div className="w-full h-full fixed top-0 left-0 z-50 flex items-center justify-center bg-gray-900/90 transition">
                <div className="position-absolute top-0 left-0 bg-olive-200 text-slate-900 flex flex-col items-center justify-center gap-4 p-4 rounded animate-fade-down animate-once animate-duration-1000 animate-ease-in-out">
                    <h3 className="text-2xl font-bold">Congratulations!</h3>
                    <p>You have guessed the correct phrase - <span className="font-bold">{data[0].values}</span></p>
                    <p>Provide a photo from the following location to redeem your ticket - <span className="font-bold">51.4200099,-0.8926331</span></p>
                    <div className="cursor-pointer p-2 border-green-500 border rounded-md inline-block">Return Home</div>
                </div> 
            </div>
        )
    }
    
    console.log();
    return (
        <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-2 mt-4">2026 Quiz</h2>
            <p className="mb-4">30 Questions, 3 Topics. All from 2026.</p>
            <hr />
            <div className="mt-4">
                <form action={checkAnswer}>
                    <p className="text-sm mb-4">{data[question].group}</p>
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
                            <div className="relative mb-8">
                                <RangeSlider className="mt-4" name="answer" min={data[question].options.rangeMin} max={data[question].options.rangeMax} step={data[question].options.increments} />
                                <span class="text-sm text-body absolute start-0 -bottom-6">Min ($100)</span>
                                <span class="text-sm text-body absolute end-0 -bottom-6">Max ($1500)</span>
                            </div>
                        }
                    </>
                    <>
                        {
                            answerCheck === 'wrong' &&
                            <div className="my-4 text-red-400 text-xl">Wrong Answer. Try Again.</div>
                        }
                    </>
                    <input type="submit" className="rounded block p-2 mt-4 bg-olive-200 text-slate-900 mx-auto cursor-pointer" value="Submit Answer" />
                </form>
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

export default Quiz