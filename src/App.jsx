import "./App.css";
import { sum } from "./helper";
import Lottery from "./Lottery";

function App() {
  // winning condition logic (ticket passed from Lottery)
  let winningConditions = (ticket) => {
    return sum(ticket) === 15; // win if ticket sum = 15
  };

  return (
    <div>
      <Lottery n={3} winningConditions={winningConditions} />
    </div>
  );
}

export default App;