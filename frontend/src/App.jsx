import { useEffect, useState } from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import TicketDetails from "./components/TicketDetails";
import * as api from "./api/tickets";

export default function App() {
    const [tickets, setTickets] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        api.getTickets()
            .then(setTickets)
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    async function run(action, message = "") {
        setBusy(true);
        setError("");
        setSuccess("");
        try {
            await action();
            setSuccess(message);
            return true;
        } catch (e) {
            setError(e.message);
            return false;
        } finally {
            setBusy(false);
        }
    }

    const viewTicket = (id) => run(async () => setSelected(await api.getTicket(id)));

    const addTicket = (data) =>
        run(async () => {
            const created = await api.createTicket(data);
            setTickets((prev) => [...prev, created]);
        }, "Ticket created");

    const editTicket = (id, changes) =>
        run(async () => {
            const updated = await api.updateTicket(id, changes);
            setTickets((prev) => prev.map((t) => (t.id === id ? updated : t)));
            setSelected(updated);
        }, "Ticket updated");

    const removeTicket = (id) =>
        run(async () => {
            await api.deleteTicket(id);
            setTickets((prev) => prev.filter((t) => t.id !== id));
            setSelected(null);
        }, "Ticket deleted");

    return (
        <main>
            <h1>Support Ticketing Tool</h1>
            {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            {(loading || busy) && <p>Loading...</p>}

            <fieldset disabled={busy} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
                <TicketForm onAdd={addTicket} />
                {!loading && <TicketList tickets={tickets} onSelect={viewTicket} />}
                {selected && <TicketDetails ticket={selected} onUpdate={editTicket} onDelete={removeTicket} />}
            </fieldset>
        </main>
    );
}