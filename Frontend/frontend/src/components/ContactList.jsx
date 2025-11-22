import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ContactList.css";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/contact")
      .then((res) => setContacts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="contact-container">
      <h2>Contact Messages</h2>
      <ul className="contact-list">
        {contacts.map((c) => (
          <li key={c._id} className="contact-item">
            <div className="contact-name">{c.name}</div>
            <div className="contact-message">{c.message}</div>
            <div className="contact-email">{c.email}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
