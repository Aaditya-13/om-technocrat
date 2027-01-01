import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const CONTACT_RECIPIENT_EMAIL = 'inquiry@omtechnocrat.in';

/**
 * Placeholder submission handler targeting CONTACT_RECIPIENT_EMAIL.
 * Replace the simulated delay with a real POST request (e.g. cPanel mail endpoint)
 * after hosting activation without modifying the Contact component UI.
 */
function submitEnquiry(_payload) {
  return new Promise((resolve) => {
    setTimeout(resolve, 1500);
  });
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      recipient: CONTACT_RECIPIENT_EMAIL,
      name: formData.get('name'),
      company: formData.get('company'),
      email: formData.get('email'),
      product: formData.get('product'),
      message: formData.get('message'),
    };

    setIsSubmitting(true);
    await submitEnquiry(payload);
    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset form success state after 5 seconds
    setTimeout(() => {
      setIsSuccess(false);
      form.reset();
    }, 5000);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-label reveal">Get in Touch</div>
        <h2 className="section-title reveal">Let's Build <span style={{ color: 'var(--orange)' }}>Together</span></h2>
        <p className="section-subtitle reveal">Partner with us for world-class automotive sheet metal solutions. Reach out for enquiries, quotes, or facility visits.</p>

        <div className="contact-grid">
          <div className="reveal-left">
            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon"><MapPin size={20} /></div>
                <div>
                  <h4>Corporate Office</h4>
                  <p>D-44/1, MIDC Area, Ambad,<br />Nashik, Maharashtra – 422010, India</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><Phone size={20} /></div>
                <div>
                  <h4>Contact</h4>
                  <a href="tel:0253-2305001">0253-2305001</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><Mail size={20} /></div>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}>{CONTACT_RECIPIENT_EMAIL}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><Clock size={20} /></div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon – Sat: 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.1174576899343!2d73.742379!3d19.961562000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeca8aef5f367%3A0x70f911a8a4ee7c1a!2sOm%20Technocrat%20Pvt.%20ltd.!5e0!3m2!1sen!2sin!4v1787572622975!5m2!1sen!2sin"
                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="OM TECHNOCRAT Location"
              ></iframe>
            </div>
          </div>

          <div className="contact-form-wrapper reveal-right">
            <h3>Business Enquiries</h3>
            <p>Fill out the form below and our team will get back to you within 24 hours.</p>

            <form id="contactForm" onSubmit={handleSubmit} style={{ display: isSuccess ? 'none' : 'block' }}>
              <div className="form-row">
                <div className="form-group floating">
                  <input type="text" id="contactName" name="name" className="form-control" placeholder=" " required />
                  <label htmlFor="contactName">Full Name *</label>
                </div>
                <div className="form-group floating">
                  <input type="text" id="contactCompany" name="company" className="form-control" placeholder=" " required />
                  <label htmlFor="contactCompany">Company *</label>
                </div>
              </div>
              <div className="form-group floating">
                <input type="email" id="contactEmail" name="email" className="form-control" placeholder=" " required />
                <label htmlFor="contactEmail">Email Address *</label>
              </div>
              <div className="form-group floating">
                <select id="contactProduct" name="product" className="form-control" defaultValue="" required>
                  <option value="" disabled hidden></option>
                  <option value="seat-frames">Seat Frames</option>
                  <option value="suv-frames">SUV 2nd Row Frames</option>
                  <option value="cushion-pan">Seat Cushion Pan</option>
                  <option value="sheet-metal">Sheet Metal Parts</option>
                  <option value="seat-tools">Seat Frame Tools</option>
                  <option value="risers">Risers for Thar Roxx</option>
                  <option value="other">Other / Custom Requirements</option>
                </select>
                <label htmlFor="contactProduct">Inquiry Type</label>
              </div>
              <div className="form-group floating">
                <textarea id="contactMessage" name="message" className="form-control" placeholder=" " required></textarea>
                <label htmlFor="contactMessage">Message *</label>
              </div>
              <button type="submit" className="btn btn-primary form-submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}>
                      <path d="M12 2v4m0 12v4m-7.071-5.071l2.828-2.828m8.486-8.486l2.828-2.828M2 12h4m12 0h4M4.929 4.929l2.828 2.828m8.486 8.486l2.828 2.828" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                    Send Message
                  </>
                )}
              </button>
            </form>

            <div className={`form-success ${isSuccess ? 'show' : ''}`} id="formSuccess">
              <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h4>Message Sent Successfully!</h4>
              <p>Thank you for reaching out. Our team will contact you within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
