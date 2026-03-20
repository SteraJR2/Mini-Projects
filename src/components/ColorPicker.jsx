import { useState } from "react";

const ColorPicker = () => {
  let [color, setColor] = useState("#FFFFFF");
  return (
    <>
      <h1>Color Picker</h1>
      <div className="colorDiv" style={{ backgroundColor: color }}>
        <h2 id="colorH2">
          Color
          <br />
          {color}
        </h2>
      </div>
      <input
        id="colorInput"
        type="color"
        onChange={(color) => setColor(color.target.value)}
      />
    </>
  );
};

export default ColorPicker;
