import React, { useState } from "react";
import Phone from "@mui/icons-material/Phone";
import Email from "@mui/icons-material/Email";
import LocationOn from "@mui/icons-material/LocationOn";
import Facebook from "@mui/icons-material/Facebook";
import Instagram from "@mui/icons-material/Instagram";
import Twitter from "@mui/icons-material/Twitter";
import toast from "react-hot-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill all fields");
      return;
    }
    // TODO: Send email via backend
    toast.success("Message sent successfully");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container text-center">
          <h1 className="text-5xl font-bold text-accent mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300">
            We'd love to hear from you
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent resize-none"
              ></textarea>
              <button type="submit" className="btn btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <Phone className="text-accent flex-shrink-0 mt-1" style={{ fontSize: 28 }} />
                <div>
                  <h3 className="font-bold mb-1">Phone</h3>
                  <p className="text-gray-600">+1 (555) 000-0000</p>
                  <p className="text-gray-600">+1 (555) 111-1111</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Email className="text-accent flex-shrink-0 mt-1" style={{ fontSize: 28 }} />
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <p className="text-gray-600">info@abayasbyassel.com</p>
                  <p className="text-gray-600">support@abayasbyassel.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <LocationOn className="text-accent flex-shrink-0 mt-1" style={{ fontSize: 28 }} />
                <div>
                  <h3 className="font-bold mb-1">Address</h3>
                  <p className="text-gray-600">123 Fashion Street</p>
                  <p className="text-gray-600">New York, NY 10001</p>
                  <p className="text-gray-600">USA</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-accent text-2xl hover:text-primary transition">
                    <Facebook />
                  </a>
                  <a href="#" className="text-accent text-2xl hover:text-primary transition">
                    <Instagram />
                  </a>
                  <a href="#" className="text-accent text-2xl hover:text-primary transition">
                    <Twitter />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
