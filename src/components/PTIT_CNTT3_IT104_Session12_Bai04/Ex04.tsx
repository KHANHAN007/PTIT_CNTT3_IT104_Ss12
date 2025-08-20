import React from "react";

function Ex04() {
  const boxColor = (color: string): object => {
    const boxStyle = {
      width: "200px",
      height: "200px",
      backgroundColor: color,
      border: "2px solid #333",
      margin: "20px auto",
    };
    return boxStyle;
  };
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div style={boxColor("red")}></div>
      <div style={boxColor("blue")}></div>
      <div style={boxColor("yellow")}></div>
      <div style={boxColor("green")}></div>
    </div>
  );
}

export default Ex04;
