import React from "react";
import "./style.css";

const Card = ({ item }) => {
  return (
    <div className="card" onClick={() => console.log(item)}>
      <img
        src={`https://picsum.photos/300/200?random=${item.id}`}
        alt={item.title}
      />
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </div>
  );
};

export default Card;
