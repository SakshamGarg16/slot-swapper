import React, { useEffect, useState } from 'react';
import { fetchWithAuth } from '../api';
import { useAuth } from '../contexts/AuthContext';

export default function Marketplace() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchWithAuth('/events/available', 'GET', null, user?.token)
      .then((res) => setEvents(res.events))
      .catch((err) => console.error(err));
  }, [user]);

  const requestSwap = async (eventId) => {
    const myEvents = await fetchWithAuth('/events/mine', 'GET', null, user.token);
    if (myEvents.events.length > 0) {
      const myEventId = myEvents.events[0]._id; // simplistic; ideal to select
      await fetchWithAuth(
        '/swap-request',
        'POST',
        { mySlotId: myEventId, theirSlotId: eventId },
        user.token
      );
      alert('Request Sent!');
    } else {
      alert('You have no events to swap!');
    }
  };

  return (
    <div>
      <h2>Marketplace</h2>
      <ul className="event-list">
        {events.map((ev) => (
          <li key={ev._id}>
            {ev.title}{' '}
            <button onClick={() => requestSwap(ev._id)}>Request Swap</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
