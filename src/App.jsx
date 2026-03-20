import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import MainPage from "./components/MainPage";
import ColorPicker from "./components/ColorPicker";
import Counter from "./components/Counter";
import DigitalClock from "./components/DigitalClock";
import Stopwatch from "./components/Stopwatch";
import TodoList from "./components/TodoList";
import WeatherApp from "./components/WeatherApp";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<MainPage></MainPage>}></Route>
          <Route path="/Colorpicker" element={<ColorPicker></ColorPicker>} />
          <Route path="/Counter" element={<Counter></Counter>}></Route>
          <Route
            path="/Digitalclock"
            element={<DigitalClock></DigitalClock>}
          ></Route>
          <Route path="/Stopwatch" element={<Stopwatch></Stopwatch>}></Route>
          <Route path="/Todolist" element={<TodoList></TodoList>}></Route>
          <Route path="/WeatherApp" element={<WeatherApp></WeatherApp>}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
