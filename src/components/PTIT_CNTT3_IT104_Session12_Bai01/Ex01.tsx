import React from "react";

function Ex01() {
  const listCourse: string[] = ["HTML", "CSS", "JavaScript", "ReactJs"];
  return (
    <div>
      <ol>
        {listCourse.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>
    </div>
  );
}

export default Ex01;
