import { useState } from "react";


const Batsman = () => {
    const [runs,setRuns] =useState(0);


    const singleHandle = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }

    return (
        <div className="player-card">
            <h3>Ki obostha Batter</h3>
            <h1>Score: {runs}</h1>
            <button onClick={singleHandle}>Singles</button>
            <button>Doubles</button>
            <button>Four</button>
            <button>Six</button>
        </div>
    );
};

export default Batsman;