import { Megaphone, Users, TrendingUp, CheckCircle } from 'lucide-react';

const packages = [
  { name: 'Spot Package', price: '$50', period: 'per spot', features: ['30-second ad spot', 'Air 3x daily for 1 week', 'Prime time slots', 'Basic reporting'] },
  { name: 'Campaign Package', price: '$500', period: 'per month', features: ['60-second ad spots', 'Air 10x daily', 'Prime + off-peak slots', 'Sponsored segment', 'Detailed reporting'] },
  { name: 'Premium Sponsor', price: '$2,000', period: 'per month', features: ['Full program sponsorship', 'Brand mentions', 'Custom segments', 'Social media promotion', 'Priority placement', 'Comprehensive analytics'] },
];

export default function Advertise() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Advertise With Us</h1>
          <p className="text-lg text-white/70 max-w-2xl">Reach over 500,000 listeners across Nimba County and beyond.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Users, value: '500K+', label: 'Weekly Listeners' },
            { icon: Megaphone, value: '40+', label: 'Programs' },
            { icon: TrendingUp, value: '20 yrs', label: 'Of Service' },
          ].map((stat) => (
            <div key={stat.label} className="card p-6 text-center">
              <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-[#0B4D2B]" />
              </div>
              <div className="font-serif text-3xl font-bold text-[#0B4D2B]">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <h2 className="font-serif text-3xl font-bold text-gray-900 text-center mb-2">Advertising Packages</h2>
        <p className="text-gray-500 text-center mb-10">Choose the plan that fits your business needs.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <div key={pkg.name} className={`card p-8 ${i === 1 ? 'border-[#C9A227] border-2' : ''}`}>
              {i === 1 && <div className="badge-gold mb-4">Most Popular</div>}
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
              <div className="mb-6">
                <span className="font-serif text-4xl font-bold text-[#0B4D2B]">{pkg.price}</span>
                <span className="text-sm text-gray-400 ml-1">{pkg.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-medium transition-colors ${i === 1 ? 'bg-[#C9A227] text-[#0B4D2B] hover:bg-[#d4ab32]' : 'bg-[#0B4D2B] text-white hover:bg-[#0d5c33]'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F8F9FA] py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-gray-900 text-center mb-8">Request a Media Kit</h2>
          <form className="card p-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Business Name" className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <input type="text" placeholder="Contact Person" className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <input type="email" placeholder="Email Address" className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <input type="tel" placeholder="Phone Number" className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
            </div>
            <textarea rows={4} placeholder="Tell us about your advertising needs..." className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
            <button className="w-full bg-[#0B4D2B] text-white py-3 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Submit Request</button>
          </form>
        </div>
      </section>
    </div>
  );
}
