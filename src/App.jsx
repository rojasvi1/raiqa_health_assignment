import React, { useState, useEffect } from "react";
import ListView from "./ListView";
import Counter from "./Counter";
import "./App.css";

export default function App() {
  const [list, setlist] = useState([]);
  useEffect(() => {
    const savedList = localStorage.getItem("list");
    if (savedList) {
      setlist(JSON.parse(savedList));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list));
  }, [list]);

  const handleAdd = (num) => {
    setlist((prev) => {
      if (prev.includes(num)) {
        alert("Duplicate number not allowed to add !!");
        return prev;
      }
      return [...prev, num]
    });
  };

  const onClear = () => {
    setlist([]);
    localStorage.removeItem("list");
  }

  return (
    <div className="app">
      <h1>Counter & List Manager</h1>
      <Counter onAdd={handleAdd} />
      <ListView numbers={list} onClear={onClear} />
    </div>
  );
}