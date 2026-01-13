import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { decrement, increment, incrementByAmount, reset } from "./redux/feature/couterSlice";
import "./App.css";

const App = () => {
  const [num, setNum] = useState(5);
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter.value);

  return (
    <div className="app-container">
      <h1 className="title">Redux Toolkit Counter</h1>

      <div className="counter-value">{counter}</div>

      <div className="button-group">
        <button className="btn" onClick={() => dispatch(increment())}>
          Increment
        </button>

        <button className="btn" onClick={() => dispatch(decrement())}>
          Decrement
        </button>
      </div>

      <div className="amount-section">
        <input
          type="number"
          value={num}
          onChange={(e) => setNum(e.target.value)}
          className="input"
        />

        <button
          className="btn primary"
          onClick={() => dispatch(incrementByAmount(Number(num)))}
        >
          Increment By Amount
        </button>

        <button 
        className="reset"
          onClick={() => dispatch(reset())}
          >
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
