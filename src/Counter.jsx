import React, { useState } from "react";

export default function Counter({ onAdd }) {
    const [count, setCount] = useState(0);
    const increamnet = () => setCount(count + 1);
    const decrement = () => count > 0 && setCount(count - 1);
    const handleAdd = () => {
        if (count > 0) {
            onAdd(count);
            setCount(0);
        }
    }
    return (
        <div className="counter">
            <h2>Counter</h2>
            <div className="controls">
                <button onClick={decrement}>-</button>
                <span>{count}</span>
                <button onClick={increamnet}>+</button>
            </div>
            <button className="add-btn" onClick={handleAdd}>
                Add to List
            </button>
        </div>
    );
}