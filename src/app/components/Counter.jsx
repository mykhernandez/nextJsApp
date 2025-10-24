"use client"
import react from 'react'
import { useState } from 'react'

function Counter() {

    // let count = "0";
    
    const [count, setCount] = useState(1)
    function addCount() {
        setCount(count + 1)
        // let newCount = count + 1
        // count = newCount
        // console.log(count)
        // return newCount
    }
    function minusCount() {
        setCount(count - 1)
        // let newCount = count - 1
        // count = newCount
        // console.log(count)
        // return newCount
    }

    return (
        <div>
            <button onClick={addCount}>Plus</button>
            <br></br>
            <button onClick={minusCount}>Minus</button>
            <p>{count}</p>
        </div>
    )
}

export default Counter