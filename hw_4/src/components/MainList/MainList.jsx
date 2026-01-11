import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../Card/Card";

const MainList = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data_fn = async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts",
        {
          params: {
            _limit: 10,
          },
        }
      );

      console.log(response.data);

      setItems(response.data);
    };
    data_fn();
  }, []);

  return (
    <div className="cards_container">
      {items.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
};

export default MainList;
