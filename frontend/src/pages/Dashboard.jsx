import React, { useEffect, useState } from 'react';
import { fetchWithAuth } from '../api';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchWithAuth('/events/mine', 'GET', null, user?.token)
      .then((res) => setEvents(res.events))
      .catch((err) => console.error(err));
  }, [user]);

  return (
    <div>
      <h2>Your Events</h2>
      <ul className="event-list">
        {events.map((ev) => (
          <li key={ev._id}>
            {ev.title} — {ev.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
