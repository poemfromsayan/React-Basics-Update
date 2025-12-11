import React, { useState, useEffect, useRef } from "react";
import { use } from "react";

function Stopwatch() {

    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0);

    useEffect(() => {

        if (isRunning) {

            intervalIdRef.current = setInterval(() => {

                setElapsedTime(Date.now() - startTimeRef.current);

            }, 10);

        }

        return () => {

            clearInterval(intervalIdRef.current);

        };

    }, [isRunning]);

    function Start() {

        setIsRunning(true);

        startTimeRef.current = Date.now() - elapsedTime;

    }

    function Stop() {

        setIsRunning(false);

    }

    function Reset() {

        setElapsedTime(0);
        setIsRunning(false);

    }

    function formatTime() {

        let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
        let seconds = Math.floor(elapsedTime / (1000) % 60);
        let milliseconds = Math.floor((elapsedTime % 1000) / 10);

        hours = String(hours).padStart(2, '0');
        minutes = String(minutes).padStart(2, '0');
        seconds = String(seconds).padStart(2, '0');
        milliseconds = String(milliseconds).padStart(2, '0');

        return `${hours}:${minutes}:${seconds}:${milliseconds}`;

    }

    return (

        <div className="stopwatch">

            <div className="time-display">

                {formatTime()}

            </div>

            <div className="controls">

                <button onClick={Start} className="start-btn"> Start </button>

                <button onClick={Stop} className="stop-btn"> Stop </button>

                <button onClick={Reset} className="reset-btn"> Reset </button>

            </div>

        </div>

    );

}

export default Stopwatch;