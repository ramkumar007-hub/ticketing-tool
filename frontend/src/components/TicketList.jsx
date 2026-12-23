export default function TicketList({tickets,onSelect}) {
    return (
        <ul>
            {tickets.map((ticket) => (
                <li key={ticket.id}>
                    <button onClick={() => onSelect(ticket.id)}>{ticket.title}</button> | {ticket.category} | {ticket.priority} | {ticket.status}
                </li>
            ))}
        </ul>
    );
}