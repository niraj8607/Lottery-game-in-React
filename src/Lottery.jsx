import { useState } from "react";
import Ticket from "./Ticket";
import { generateTicket} from "./helper";

export default function Lottery({ n, winningConditions }) {
  let [ticket, setTicket] = useState(generateTicket(n));

  // check if ticket meets winning condition
  let isWinning = winningConditions(ticket);

  let buyTicket = () => {
    setTicket(generateTicket(n));
  };

  return (
    <div>
      <h1>Lottery Game!</h1>
      <Ticket ticket={ticket} />
      <br />
      <button onClick={buyTicket}>Buy New Ticket</button>
      <h3 className="winning-message">
        {isWinning && "🎉 Congratulations, you won!"}
      </h3>
    </div>
  );
}