import React from "react";
import ContactForm from "./ContactForm";
import "./Services.css";

export default function Services() {
  return (
    <div className="services-container">
      <h1>Our Services</h1>
      <p>Contact us using the form below.</p>

      <div className="services-form-box">
        <ContactForm />
      </div>
    </div>
  );
}
