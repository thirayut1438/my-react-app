import React, { useState } from "react";
import CountUp from "react-countup";
import "./randomnumber.css";

function randomN() {
  return Math.ceil(Math.random() * 9); // สุ่มเลข 1–9
}

function RandomnumberMachine({ title, size }) {
  const initalCounter = Array(size).fill(0);
  const [counter, setCounter] = useState(initalCounter);

  const handleRandom = () => {
    const result = counter.map(() => randomN());
    setCounter(result);
  };

  return (
    <>
      <h1 className="randomnumber-title">{title}</h1>
      <div className="randomnumber-container">
        {
          counter.map((item, index) =>(<CountUp key={index} className="randomnumber-number" start={0} end={counter[0]} duration={1} />))
      }
      </div>
      <button className="randomnumber-button" onClick={handleRandom}>
        Random
      </button>
    </>
  );
}

function Randomnumber() {
  return (
    <>
      <RandomnumberMachine title="เลข3หลักที่สุ่มได้" size = {3} />
      <RandomnumberMachine title="เลข2หลักที่สุ่มได้" size = {2}/>
    </>
  );
}

export default Randomnumber;
