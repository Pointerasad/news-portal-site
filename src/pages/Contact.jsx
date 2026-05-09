import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  clearContactState,
  sendContactMessage,
} from "../features/contact/contactSlice";

const Contact = () => {
  const dispatch = useDispatch();

  const { loading, error, success } = useSelector((state) => state.contact);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    return () => {
      dispatch(clearContactState());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendContactMessage(formData));

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="container section">
      <div className="contact-grid">
        <div>
          <h1>Contact Us</h1>
          <p>
            Have a question, suggestion, or news-related query? Send us a
            message.
          </p>

          <div className="contact-info">
            <p>
              <strong>Email:</strong> support@dailynews.com
            </p>
            <p>
              <strong>Phone:</strong> +880 1700 000000
            </p>
            <p>
              <strong>Address:</strong> Dhaka, Bangladesh
            </p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {success && (
            <p className="success-text">Message submitted successfully.</p>
          )}
          {error && <p className="error-text">{error}</p>}

          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Write your message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default Contact;