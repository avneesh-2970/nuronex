import React from "react";
import { useState } from "react";

export const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            alert(data.message);

            // reset form
            setForm({
                name: "",
                email: "",
                phone: "",
                message: "",
            });

        } catch (error) {
            console.log(error);
            alert("Error sending message");
        }
    };
    return (
        <section id="contact" className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Left Info */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Contact Us
                    </h1>

                    <p className="mt-4 text-gray-600 text-lg">
                        Have a project in mind? Let’s talk and build something amazing with AI.
                    </p>

                    <div className="mt-8 space-y-4 text-gray-700">
                        <p>📧 Email: contact@aicompany.com</p>
                        <p>📞 Phone: +91 98765 43210</p>
                        <p>📍 Location: India</p>
                    </div>
                </div>

                {/* Right Form */}
                <div className="bg-white p-8 rounded-xl shadow-md">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                        Send a Message
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className="bg-white w-full border px-4 py-3 rounded-lg"
                        />

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Your Email"
                            className="bg-white w-full border px-4 py-3 rounded-lg"
                        />

                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Your Phone"
                            className="bg-white w-full border px-4 py-3 rounded-lg"
                        />

                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Your Message"
                            className="bg-white w-full border px-4 py-3 rounded-lg"
                        />

                        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg">
                            Send Message
                        </button>

                    </form>
                </div>

            </div>
        </section>
    );
};









