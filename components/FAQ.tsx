import React from 'react';
import { motion, Variants } from 'framer-motion';

const messages = [
    { sender: 'user', text: "Hi, I’m interested in learning more about Cancal Engineering. Can I ask a few questions?" },
    { sender: 'bot', text: "Of course! I’m here to help. 😊 Ask away." },
    { sender: 'user', text: "What services do you offer?" },
    { sender: 'bot', text: "We specialize in:\n- 🌞 Solar energy solutions\n- ⚡ Electrical installations & rewiring\n- 🔍 Energy audits\n- 💼 Consultancy for homes, businesses, and industries." },
    { sender: 'user', text: "So it’s not just solar, right?" },
    { sender: 'bot', text: "Exactly! While solar is a big part of what we do, we also handle all kinds of electrical engineering services — from wiring and surge protection to backup systems." },
    { sender: 'user', text: "Cool. Where are you based?" },
    { sender: 'bot', text: "We’re based in Nigeria 🇳🇬 — and we work with clients across many states. We’re also open to regional projects if needed." },
    { sender: 'user', text: "Can I get a custom solar system for my house?" },
    { sender: 'bot', text: "Absolutely! We design systems tailored to your energy needs, space, and budget — whether it’s off-grid, hybrid, or a backup setup." },
    { sender: 'user', text: "Have you worked with any big clients?" },
    { sender: 'bot', text: "Yes! We've worked with First Bank, Zenith Bank, and Covenant University, among others. We also serve many residential and commercial clients." },
    { sender: 'user', text: "Are your installations guaranteed?" },
    { sender: 'bot', text: "✅ Yes! We use certified, top-quality equipment and offer warranties on both products and installation services." },
    { sender: 'user', text: "What about support after installation?" },
    { sender: 'bot', text: "We’ve got you covered! We provide regular maintenance and fast after-sales support to keep your system running smoothly." },
    { sender: 'user', text: "How do I get a quote?" },
    { sender: 'bot', text: "Just contact us by phone, email, or through our website. We’ll schedule a free consultation and give you a detailed quote." },
    { sender: 'user', text: "How long does a typical installation take?" },
    { sender: 'bot', text: "It depends on the project size, but most home or office systems are up and running in just a few days!" },
    { sender: 'user', text: "What makes Cancal stand out?" },
    { sender: 'bot', text: "We're committed to quality, innovation, and customer satisfaction, combining technical expertise with the best equipment and a client-first approach." },
    { sender: 'user', text: "Thanks! That’s all I needed." },
    { sender: 'bot', text: "You’re welcome! Feel free to Contact Us any time if you have more questions. 😊" }
];

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.4,
            ease: 'easeOut',
        },
    },
};


const FAQ: React.FC = () => {
    return (
        <section id="faq" className="py-16 lg:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-dark">
                        Have a Question?
                    </h2>
                    <p className="mt-4 text-lg text-text-body">
                        Chat with us! Here are some answers to common questions.
                    </p>
                </div>

                <div
                    className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8 bg-slate-100 rounded-2xl shadow-inner space-y-4"
                >
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            {msg.sender === 'bot' && (
                                <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 mb-1 flex items-center justify-center text-white text-lg font-bold">
                                    C
                                </div>
                            )}
                            <div
                                className={`max-w-[85%] sm:max-w-[75%] p-3 px-4 rounded-2xl shadow-sm ${msg.sender === 'user'
                                        ? 'bg-primary text-white rounded-br-none'
                                        : 'bg-white text-dark rounded-bl-none'
                                    }`}
                            >
                                <p className="text-sm sm:text-base whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;