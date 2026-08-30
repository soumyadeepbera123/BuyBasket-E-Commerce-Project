import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Remove error when user starts typing
    setErrors({
      ...errors,
      [name]: "",
    });

    setSubmitted(false);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must contain at least 10 characters";
    }

    return newErrors;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 font-semibold uppercase tracking-wider text-orange-500">
            Get In Touch
          </p>

          <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Have a question about your order or our products? Send us a
            message and our team will get back to you.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {/* Contact Information */}
          <div className="rounded-2xl bg-orange-500 p-8 text-white shadow-lg">
            <h2 className="mb-6 text-2xl font-bold">
              Let's Talk
            </h2>

            <p className="mb-8 text-orange-100">
              We're here to help you with your shopping experience.
            </p>

            <div className="space-y-6">

              <div>
                <h3 className="font-semibold">📍 Address</h3>
                <p className="mt-1 text-orange-100">
                  123 Shopping Street,
                  <br />
                  Kolkata, West Bengal 700001
                </p>
              </div>

              <div>
                <h3 className="font-semibold">📧 Email</h3>
                <p className="mt-1 text-orange-100">
                  support@shopnest.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold">📞 Phone</h3>
                <p className="mt-1 text-orange-100">
                  +91 98765 43210
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl bg-white p-6 shadow-lg md:col-span-2 md:p-8">

            {/* Success Message */}
            {submitted && (
              <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
                ✅ Your message has been sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name + Email */}
              <div className="grid gap-5 md:grid-cols-2">

                {/* Name */}
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
                      errors.name
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                  />

                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                  />

                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What can we help you with?"
                  className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
                    errors.subject
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                  }`}
                />

                {errors.subject && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <div className="mb-2 flex justify-between">
                  <label className="font-medium text-gray-700">
                    Message
                  </label>

                  <span className="text-sm text-gray-400">
                    {formData.message.length}/500
                  </span>
                </div>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={500}
                  rows="5"
                  placeholder="Write your message..."
                  className={`w-full resize-none rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
                    errors.message
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                  }`}
                />

                {errors.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;