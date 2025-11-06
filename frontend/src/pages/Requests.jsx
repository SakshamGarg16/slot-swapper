import React, { useEffect, useState } from 'react';
import { fetchWithAuth } from '../api';
import { useAuth } from '../contexts/AuthContext';

export default function Requests() {
  const { user } = useAuth();
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);

  useEffect(() => {
    fetchWithAuth('/swap-requests/incoming', 'GET', null, user?.token)
      .then((res) => setIncoming(res.requests))
      .catch((err) => console.error(err));

    fetchWithAuth('/swap-requests/outgoing', 'GET', null, user?.token)
      .then((res) => setOutgoing(res.requests))
      .catch((err) => console.error(err));
  }, [user]);

  const respond = async (id, accept) => {
    await fetchWithAuth(
      `/swap-requests/${id}/${accept ? 'accept' : 'reject'}`,
      'POST',
      null,
      user.token
    );
    alert(`Swap ${accept ? 'accepted' : 'rejected'}`);
  };

  return (
    <div>
      <h2>Incoming Requests</h2>
      <ul className="event-list">
        {incoming.length === 0 && <p>No incoming requests</p>}
        {incoming.map((req) => (
          <li key={req._id}>
            From: {req.requester.email}{' '}
            <button onClick={() => respond(req._id, true)}>Accept</button>
            <button onClick={() => respond(req._id, false)}>Reject</button>
          </li>
        ))}
      </ul>

      <h2>Outgoing Requests</h2>
      <ul className="event-list">
        {outgoing.length === 0 && <p>No outgoing requests</p>}
        {outgoing.map((req) => (
          <li key={req._id}>
            To: {req.responder.email} — {req.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
