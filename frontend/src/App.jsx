import TicketList from "./components/TicketList";
import { initialTickets } from "./data/tickets";

export default function App() {
    return (
        <main>
            <h1>Support Ticketing Tool</h1>
            <TicketList tickets={initialTickets} />
        </main>
    );
}