import React, { useState } from "react";

export default function ListView({ numbers, onClear }) {
    const [isAscending, setIsAscending] = useState(true);
    const toggleSort = () => {
        setIsAscending(!isAscending);
    }
    const sortedNumbers = [...numbers].sort((a, b) => {
            return isAscending ? a - b : b - a;
    });
    const highest = Math.max(...numbers);
    const lowest = Math.min(...numbers);

    return (
        <div className="list-container">
            <h2>List</h2>
            <button className="toggle-btn" onClick={toggleSort}> sort: {isAscending ? "Ascending" : "decending"}</button>
            <button className="reset-btn" onClick={onClear} style={{ marginLeft: "10px" }}> Reset List</button>
            <ul>
                {sortedNumbers.map((num, idx) => (
                    <li key={idx}
                        style={{
                            color: num === highest ? "green" : num === lowest ? "red" : "black",
                            fontWeight: num === highest || num === lowest ? "bold" : "normal"
                        }}>{num}</li>
                ))}
            </ul>
        </div>
    );
}