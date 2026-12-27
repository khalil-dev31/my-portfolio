
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Code2, ArrowUpRight } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        "service_n3o2mde",
        "template_8s8cto8",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "iM2pYDs63-XaBYzBZ"
      );

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="contact-content">
        <span className="section-label">GET IN TOUCH</span>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p>
          I'm always open to discussing new opportunities, interesting
          projects, and ways to create something meaningful.
        </p>

        <a href="mailto:khalilkh617@gmail.com" className="contact-email">
          <Mail size={20} />
          khalilkh617@gmail.com
          <ArrowUpRight size={18} />
        </a>

        <div className="contact-socials">
          <a
            href="https://github.com/khalil-dev31"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={19} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/khalil-khdev/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="contact-form-wrapper">
        <h3>Send me a message</h3>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
            <ArrowUpRight size={18} />
          </button>

          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;
