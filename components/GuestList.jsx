'use client';

import { useState, useEffect } from 'react';

export default function GuestList() {
    const [guests, setGuests] = useState([]);
    const [events, setEvents] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [eventId, setEventId] = useState('');

    useEffect(() => {
        fetch('/api/guests').then(r => r.json()).then(setGuests);
        fetch('/api/events').then(r => r.json()).then(setEvents);
    }, []);

    async function addGuest() {
        if (!name.trim() || !email.trim() || !eventId) return;

        const event = events.find(e => e.id === Number(eventId));
        const res = await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, eventId: Number(eventId), eventName: event?.name }),
        });
        const newGuest = await res.json();
        setGuests([...guests, newGuest]);
        setName('');
        setEmail('');
        setEventId('');
    }

    async function removeGuest(id) {
        // Remove from UI only — extend API if you want to delete from JSON too
        setGuests(guests.filter(g => g.id !== id));
    }

    return (
        <div className="max-w-lg mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Guest List</h1>

        {/* Form */}
        <div className="flex flex-col gap-3 mb-6">
            <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Guest name"
            className="border-2 border-gray-300 rounded px-3 py-2"
            />
            <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email address"
            className="border-2 border-gray-300 rounded px-3 py-2"
            />
            <select
            value={eventId}
            onChange={e => setEventId(e.target.value)}
            className="border-2 border-gray-300 rounded px-3 py-2"
            >
            <option value="">Select an event</option>
            {events.map(event => (
                <option key={event.id} value={event.id}>
                {event.name} — {event.date}
                </option>
            ))}
            </select>
            <button
            onClick={addGuest}
            className="bg-black text-white rounded px-4 py-2 hover:bg-gray-800"
            >
            Add Guest
            </button>
        </div>

        {/* Guest List */}
        <p className="text-sm text-gray-500 mb-3">{guests.length} guests total</p>
        <ul className="flex flex-col gap-2">
            {guests.map(guest => (
            <li key={guest.id} className="flex justify-between items-center border rounded px-3 py-2">
                <div>
                <p className="font-medium">{guest.name}</p>
                <p className="text-sm text-gray-500">{guest.email}</p>
                <p className="text-xs text-gray-400">{guest.eventName}</p>
                </div>
                <button
                onClick={() => removeGuest(guest.id)}
                className="text-red-500 text-sm hover:text-red-700"
                >
                Remove
                </button>
            </li>
            ))}
        </ul>
        </div>
    );
}