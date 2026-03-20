import React, { useEffect, useState } from "react";

const DigitalClock = () => {
  const [date, setDate] = useState(new Date());
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const meridian = hours >= 12 ? " PM" : " AM";

  if (hours % 12 === 0) {
    hours = 12;
  } else if (hours < 10) {
    hours = String(hours).padStart(2, 0);
  } else {
    hours %= 12;
  }

  useEffect(() => {
    let intervalID;

    const updateClock = () => {
      const now = new Date();
      setDate(now);
      const delay = 1000 - now.getMilliseconds();
      intervalID = setTimeout(updateClock, delay);
    };
    updateClock();

    return () => {
      clearTimeout(intervalID);
    };
  }, []);

  return (
    <>
      <div className="clockContainer">
        <h1>
          {hours} : {String(minutes).padStart(2, 0)} :{" "}
          {String(seconds).padStart(2, 0)} {meridian}
        </h1>
      </div>
    </>
  );
};

export default DigitalClock;
