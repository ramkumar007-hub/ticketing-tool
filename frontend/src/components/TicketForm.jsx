import { useState } from "react";

const emptyForm = { title: "", description: "", category: "GENERAL", priority: "LOW" };

export default function TicketForm({ onAdd }) {
    const [form, setForm] = useState(emptyForm);

    function handleChange(e) {
    const { name, value } = e.target;
    const isText = name === "title" || name === "description";
    const newValue = isText ? value.charAt(0).toUpperCase() + value.slice(1) : value;
    setForm({ ...form, [name]: newValue });
}

    async function handleSubmit(e) {
        e.preventDefault();
        if (!form.title.trim() || !form.description.trim()) return;
        const saved = await onAdd(form);
        if (saved) setForm(emptyForm);
    }

    return (
        <form id="new" onSubmit={handleSubmit}>
            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
            <select name="category" value={form.category} onChange={handleChange}>
               <option value="TECHNICAL">Technical</option>
               <option value="BILLING">Billing</option>
               <option value="GENERAL">General</option>
            </select>
            <select name="priority" value={form.priority} onChange={handleChange}>
                <option>LOW</option>
                <option>MEDIUM</option>
                <option>HIGH</option>
            </select>
            <button type="submit">Create Ticket</button>
        </form>
    );
}