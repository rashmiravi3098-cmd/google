import React,{useState} from 'react'

const Counter = () => {
    const[count, setCount] = useState(
    Number(localStorage.getItem("count")) || 0
    );

    const increment = () => {
        const newCount = count + 1;
        setCount(newCount);
        localStorage.setItem("count", newCount);
    };

    const decrement = () => {
        const newCount = count - 1;
        setCount(newCount);
        localStorage.setItem("count", newCount);
    };

    const reset = () => {
        setCount(0);
        localStorage.setItem("count", 0);
    };

  return (
    <div>
         <h1>Counter App</h1>
            <h2>Count:{count}</h2>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Counter