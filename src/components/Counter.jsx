import React, { useState } from 'react';
import '../App.css';
const Counter = () => {
    const [cnt, setCnt] = useState(0);
    function increment() {
        setCnt(cnt + 1);
    }
    function decrement() {
        setCnt(cnt - 1);
    }
    return (
        <div className='flex justify-end items-center sm:gap-5 gap-2'>
            <button
                className=" border border-[#FFA229] rounded-full w-7 h-7 flex items-center text-center justify-center"
                onClick={increment}>+</button>
            <h1 className='text-2xl'>{cnt}</h1>
            <button onClick={decrement} className=" border border-[#FFA229] rounded-full w-7 h-7 flex items-center text-center justify-center">-</button>
        </div>
    )
}
export default Counter;
