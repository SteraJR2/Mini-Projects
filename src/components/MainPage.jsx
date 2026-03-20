import { Link } from "react-router-dom";
const MainPage = () => {
  return (
    <>
      <h1>Choose a Project</h1>
      <Link to="/Colorpicker">
        <button className="firstBtns">Color Picker</button>
      </Link>
      <Link to="/Counter">
        <button className="firstBtns">Counter</button>
      </Link>
      <Link to="/Digitalclock">
        <button className="firstBtns"> Digital Clock</button>
      </Link>
      <Link to="/Stopwatch">
        <button className="firstBtns">Stopwatch</button>
      </Link>
      <Link to="/Todolist">
        <button className="firstBtns">Todo List</button>
      </Link>
      <Link to="/WeatherApp">
        <button className="firstBtns">Weather App</button>
      </Link>
    </>
  );
};

export default MainPage;
