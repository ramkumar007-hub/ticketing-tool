export default function TicketList({tickets}) {
    return (
        <ul>
            {tickets.map((ticket) => (
                <li key={ticket.id}>
                    {ticket.title} | {ticket.category} | {ticket.priority} | {ticket.status}
                </li>
            ))}
        </ul>
    );
}