import React from 'react';
import './Contact.css';
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

function Contact() {
  return (
    <section className="contact-section">
      <h2 className="contact-title">🚀 Let's Connect</h2>
      <p className="contact-subtitle">
        I'm currently available for freelance or full-time roles.  
        Let’s build something <span>amazing</span> together!
      </p>

      <form className="contact-form">
        <table className="contact-table">
          <tbody>
            <tr>
              <td colSpan="3">
                <input type="text" placeholder="Your Name" required />
              </td>
            </tr>
            <tr>
              <td></td>
              <td>
                <input type="email" placeholder="Your Email" required />
              </td>
              <td></td>
            </tr>
            <tr>
              <td colSpan="3">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </td>
            </tr>
            <tr>
              <td colSpan="3" style={{ textAlign: 'center' }}>
                <button type="submit">✨ Send Message ✨</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>

      <div className="contact-icons">
        <a href="mailto:youremail@example.com"><FaEnvelope /></a>
        <a href="tel:+918889371247"><FaPhoneAlt /></a>
        <a href="https://www.linkedin.com/in/nileshsinha" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="https://github.com/nileshsinha" target="_blank" rel="noreferrer"><FaGithub /></a>
      </div>
    </section>
  );
}

export default Contact;
