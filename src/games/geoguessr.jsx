import { Link } from "react-router";

import data from '../data/geoguessr.json';

function Geoguessr() {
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
        <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-2 mt-4">Geoguessr</h2>
            <p className="mb-4">25 Locations from places we've visited, stayed at, lived in or briefly passed.</p>
            <hr />
            <>
                {
                    data && (
                        renderVictory()
                    )
                }
            </>
        </div>
    )
};

export default Geoguessr