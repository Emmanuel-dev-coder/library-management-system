import { useState } from 'react';

const SPACES = [
  { id: 1, name: 'Study Room A' },
  { id: 2, name: 'Study Room B' },
  { id: 3, name: 'Meeting Room' },
  { id: 4, name: 'Computer Lab' },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  });
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (form.endTime <= form.startTime) {
      setError('End time must be after start time.');
      return;
    }

    const space = SPACES.find((s) => String(s.id) === form.spaceId);
    setMessage(
      `Booking request: ${space.name} on ${form.date}, ${form.startTime} to ${form.endTime}`
    );
    console.log('Booking payload:', form);
  }

  return (
    <main className="form-page">
      <h1>Book a space</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Space
          <select
            name="spaceId"
            value={form.spaceId}
            onChange={handleChange}
            required
          >
            <option value="">Select a space...</option>
            {SPACES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Start time
          <input
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          End time
          <input
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button type="submit">Submit booking</button>
      </form>
    </main>
  );
}