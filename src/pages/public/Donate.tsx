import { useState } from 'react';
import { Heart, Shield, Users, Radio } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Donate() {
  const [amount, setAmount] = useState(50);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [purpose, setPurpose] = useState('General Support');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const { error: insertError } = await supabase.from('donations').insert({
      donor_name: anonymous ? 'Anonymous' : name,
      donor_email: email || null,
      donor_phone: phone || null,
      amount,
      purpose,
      payment_method: 'Mobile Money',
      status: 'completed',
      message: message || null,
      is_anonymous: anonymous,
    });
    if (insertError) {
      setError('Something went wrong. Please try again.');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
          <Heart className="w-10 h-10 text-[#0B4D2B]" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-gray-900 mb-3">Thank You for Your Support!</h1>
        <p className="text-gray-500 mb-8">Your donation of ${amount} helps us continue serving the people of Nimba County with quality broadcasting.</p>
        <button onClick={() => setSubmitted(false)} className="bg-[#0B4D2B] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">
          Make Another Donation
        </button>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Support Radio Karn</h1>
          <p className="text-lg text-white/70 max-w-2xl">Your donation keeps the Voice of Peace on air. Every contribution makes a difference.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-4">Why Donate?</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Radio Karn Voice of Peace has served Nimba County for 20 years as an independent community radio station. We rely on the generosity of listeners and supporters to maintain our broadcasts, upgrade equipment, and expand our programming.
            </p>
            <div className="space-y-4">
              {[
                { icon: Radio, title: 'Keep Us On Air', desc: 'Help cover daily operational costs and transmission expenses.' },
                { icon: Users, title: 'Community Programs', desc: 'Support educational, health, and agricultural programming.' },
                { icon: Shield, title: 'Independent Voice', desc: 'Maintain our independence as a trusted source of information.' },
              ].map((item) => (
                <div key={item.title} className="card p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#0B4D2B]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="card p-8 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-gray-900">Make a Donation</h2>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Amount (USD)</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {[25, 50, 100, 250].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAmount(amt)}
                      className={`py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        amount === amt ? 'bg-[#0B4D2B] text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Purpose</label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm"
                >
                  <option>General Support</option>
                  <option>Equipment Fund</option>
                  <option>Transmitter Upgrade</option>
                  <option>Youth Programs</option>
                  <option>Community Outreach</option>
                </select>
              </div>

              {!anonymous && (
                <>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </>
              )}

              <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Leave a message (optional)" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />

              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="accent-[#0B4D2B]" />
                Donate anonymously
              </label>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button type="submit" className="w-full bg-[#C9A227] text-[#0B4D2B] py-3 rounded-lg font-semibold hover:bg-[#d4ab32] transition-colors">
                Donate ${amount}
              </button>
              <p className="text-xs text-gray-400 text-center">Secure payment via Mobile Money</p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
