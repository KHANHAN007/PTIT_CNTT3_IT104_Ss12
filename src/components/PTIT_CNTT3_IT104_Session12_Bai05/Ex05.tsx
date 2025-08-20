import React from "react";

function Ex05() {
  interface User {
    firstName: string;
    lastName: string;
  }
  const user: User = {
    firstName: "Đặng Khánh",
    lastName: "An",
  };
  const formatName = (user: User): string => {
    return `${user.firstName} ${user.lastName}`;
  };
  return <div>Họ và tên: {formatName(user)}</div>;
}

export default Ex05;
