import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount((prev) => prev + 1);
    }

    const decrement = () => {
        if (count > 0){
            setCount((prev) => prev - 1);
        }
    }

    const reset = () => {
        setCount(0);
    }

    const double = () => {
        setCount((prev) => prev * 2);
    }
    
    return (
        <div>
            <p>Count: {count <= 10 ? count: "Limit Reached"} </p>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={double}>Double</button>
            <button onClick={reset}>reset</button>
        </div>
        
    )
}

export default Counter;