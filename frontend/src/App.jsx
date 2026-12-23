import { useState } from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import { initialTickets } from "./data/tickets";
import TicketDetails from "./components/TicketDetails";

export default function App() {
    const [tickets, setTickets] = useState(initialTickets);

    function addTicket(data) {
        setTickets([...tickets, { ...data, id: Date.now(), status: "OPEN" }]);
    }
const [selectedId, setSelectedId] = useState(null);
const selected = tickets.find((t) => t.id === selectedId);

function updateTicket(id, changes) {
    setTickets(tickets.map((t) => (t.id === id ? { ...t, ...changes } : t)));
}

function deleteTicket(id) {
    setTickets(tickets.filter((t) => t.id !== id));
}
    return (
        <main>
            <h1>Support Ticketing Tool</h1>
            <TicketForm onAdd={addTicket} />
            <TicketList tickets={tickets} onSelect={setSelectedId} />
{selected && <TicketDetails ticket={selected} onUpdate={updateTicket} onDelete={deleteTicket} />}
        </main>
    );
}