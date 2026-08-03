import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-white/70 max-w-2xl">We'd love to hear from you. Reach out with questions, feedback, or story tips.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            {[
              { icon: MapPin, title: 'Visit Us', lines: ['Karnplay City', 'Nimba County, Liberia'] },
              { icon: Phone, title: 'Call Us', lines: ['+231 77 000 1000', 'Studio Line · 24/7'] },
              { icon: Mail, title: 'Email Us', lines: ['info@radiokarn.lr', 'news@radiokarn.lr'] },
            ].map((item) => (
              <div key={item.title} className="card p-6">
                <div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#0B4D2B]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                {item.lines.map((line) => <p key={line} className="text-sm text-gray-500">{line}</p>)}
              </div>
            ))}
            <div className="card p-6">
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">Studio Hours</h3>
              <div className="space-y-1.5 text-sm text-gray-500">
                <div className="flex justify-between"><span>Broadcasting</span><span className="font-medium text-gray-700">24/7</span></div>
                <div className="flex justify-between"><span>Office</span><span className="font-medium text-gray-700">Mon-Fri, 8AM-5PM</span></div>
                <div className="flex justify-between"><span>Studio Visits</span><span className="font-medium text-gray-700">By Appointment</span></div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {submitted ? (
              <div className="card p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-[#0B4D2B]" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">Message Sent!</h2>
                <p className="text-gray-500">Thank you for reaching out. We'll get back to you within 48 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="mt-6 text-[#0B4D2B] font-medium hover:underline">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-8 space-y-5">
                <h2 className="font-serif text-2xl font-bold text-gray-900">Send a Message</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Subject</label>
                  <input type="text" required value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Message</label>
                  <textarea rows={6} required value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
                <button type="submit" className="bg-[#0B4D2B] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
