
import React from 'react';
import { LocationMarkerIcon, PhoneIcon, MailIcon, ArrowRightIcon } from './Icons';

const contactDetails = [
  {
    icon: <LocationMarkerIcon className="w-6 h-6 text-primary" />,
    title: 'Our Office',
    text: '123 Engineering Lane, Lagos, Nigeria',
  },
  {
    icon: <PhoneIcon className="w-6 h-6 text-primary" />,
    title: 'Call Us',
    text: '+234 801 234 5678',
  },
  {
    icon: <MailIcon className="w-6 h-6 text-primary" />,
    title: 'Email Us',
    text: 'info@cancalengineering.com',
  },
];

const ContactUs: React.FC = () => {
  return (
    <section id="contact-us" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-text-body">
            We're here to help and answer any question you might have. We look forward to hearing from you.
          </p>
        </div>

        <div className="mt-12 lg:mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left Column: Contact Info */}
          <div className="flex flex-col gap-8">
            {contactDetails.map((item, index) => (
              <div key={index} className="flex items-start gap-5 p-6 bg-background rounded-2xl border border-stroke">
                <div className="flex-shrink-0 bg-primary/10 p-4 rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark">{item.title}</h3>
                  <p className="mt-1 text-text-body text-base">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Right Column: Contact Form */}
          <div className="bg-background p-8 rounded-2xl border border-stroke">
            <h3 className="text-2xl font-bold text-dark mb-6">Send us a Message</h3>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-body mb-1.5">Full Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-primary focus:border-primary transition"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-body mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-primary focus:border-primary transition"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-text-body mb-1.5">Subject</label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-primary focus:border-primary transition"
                  placeholder="Regarding your services"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-body mb-1.5">Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-primary focus:border-primary transition"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary text-white font-semibold rounded-full hover:brightness-95 transition-all shadow-sm"
                >
                  <span>Send Message</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
