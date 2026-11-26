import { useState } from "react";

export const CounterButton = () => {
    console.log('render!')
    const [count, setCount] = useState<number>(0);

    let myCount = 0;
    let incMyCount = () => {
        console.log('click!')
        myCount++
    };

    return <>
        <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
        >
            (hook) Count is {count}
        </button>

        <button
            type="button"
            className="counter"
            onClick={incMyCount}
        >
            (my code) Count is {myCount}
        </button>
    </>
}