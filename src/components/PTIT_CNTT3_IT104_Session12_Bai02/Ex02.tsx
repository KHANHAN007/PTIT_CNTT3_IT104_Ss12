import React from "react";

function Ex02() {
    const a: number = 10;
    const b: number = 10;
  const add = (a: number, b: number): number => {
    return a + b;
  };
  const substract = (a: number, b: number): number => {
    return a - b;
  };
  const multiply = (a: number, b: number): number => {
    return a * b;
  };
  const divide = (x: number, y: number): number => {
    return y !== 0 ? x / y : NaN;
  };
    return <div>
        <li>a + b = {add(a, b)}</li>
      <li>a - b = {substract(a,b)}</li>
        <li>a * b = {multiply(a, b)}</li>
        <li>a / b = {divide(a, b)}</li>
  </div>;
}

export default Ex02;
