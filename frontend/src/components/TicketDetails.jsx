export default function TicketDetails({ ticket, onUpdate, onDelete }) {
    return (
        <section>
            <h2>{ticket.title}</h2>
            <p>{ticket.description}</p>
            <p>Category: {ticket.category}</p>
            <label>
                Status
                <select value={ticket.status} onChange={(e) => onUpdate(ticket.id, { status: e.target.value })}>
                    <option>OPEN</option>
                    <option>IN_PROGRESS</option>
                    <option>RESOLVED</option>
                </select>
            </label>
            <label>
                Priority
                <select value={ticket.priority} onChange={(e) => onUpdate(ticket.id, { priority: e.target.value })}>
                    <option>LOW</option>
                    <option>MEDIUM</option>
                    <option>HIGH</option>
                </select>
            </label>
            <button onClick={() => onDelete(ticket.id)}>Delete</button>
        </section>
    );
}