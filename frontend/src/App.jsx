import { useState } from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import { initialTickets } from "./data/tickets";

export default function App() {
    const [tickets, setTickets] = useState(initialTickets);

    function addTicket(data) {
        setTickets([...tickets, { ...data, id: Date.now(), status: "OPEN" }]);
    }

    return (
        <main>
            <h1>Support Ticketing Tool</h1>
            <TicketForm onAdd={addTicket} />
            <TicketList tickets={tickets} />
        </main>
    );
}