import { useState } from "react"

function Counter()
{
    let [count,setCount] = useState<number>(0)

    const IncrementValue = () => {
        // setCount(count+1)

        setCount(prevCount => prevCount + 1)
        setCount(prevCount => prevCount + 1)
    }
    const DecrementValue = () => {
        if(count > 0)
            setCount(count-1)
    }

    return (
        <div>
            <h1>Counting...</h1>
            <h2>Count: {count}</h2>
            <button onClick={IncrementValue}>Increment Count</button>
            <br />
            <button onClick={DecrementValue}>Decrement Count</button>
        </div>
    )
    // dom, virtualDom, react-fiber, reconcelation
}

export default Counter