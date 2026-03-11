import React from "react";

const Info = ({ messages, setMessages }) => {
  return (
    <div className="info">
      {messages.map((message, index) => {
        return <p key={index}>學習內容:{message}</p>;
      })}
    </div>
  );
};

export default Info;
