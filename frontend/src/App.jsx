const tickets = [
  { id: 1, title: "Unable to login", priority: "HIGH", status: "OPEN" },
  { id: 2, title: "Wrong bill amount", priority: "MEDIUM", status: "IN_PROGRESS" },
];

function App() {
  return (
    <main>
      <h1>Support Ticketing Tool</h1>
      <ul>
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            {ticket.title} | {ticket.priority} | {ticket.status}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
