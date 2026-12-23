import { useState } from "react";

const emptyForm = { title: "", description: "", category: "Technical", priority: "LOW" };

export default function TicketForm({ onAdd }) {
    const [form, setForm] = useState(emptyForm);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.title.trim() || !form.description.trim()) return;
        onAdd(form);
        setForm(emptyForm);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
            <select name="category" value={form.category} onChange={handleChange}>
                <option>Technical</option>
                <option>Billing</option>
                <option>General</option>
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