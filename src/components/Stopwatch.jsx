import React,{useState,useEffect} from 'react'

const Stopwatch = () => {
    
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    console.log("rendering...");

    useEffect(() => {
        console.log("useEffect running...");
        if(seconds===10000){
            return
        }
        if(isRunning){
        setTimeout(() => {
             setSeconds(seconds+1)
            
        }, 1000);
    }

    },[seconds,isRunning]);

    const start = () => {
        setIsRunning(true);
    };

    const stop = () => {
        setIsRunning(false);
    };

    const reset = () => {
        setIsRunning(false);
        setSeconds(0);
    };
  return (
    <div style={{ textAlign:"center", marginTop:"50px" }}>

            <h1>Stopwatch</h1>

            <h2>{seconds} Seconds</h2>

            <button onClick={start}>Start</button>

            <button onClick={stop}>Stop</button>

            <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Stopwatch