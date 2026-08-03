import { Radio, Award, Users, MapPin, Heart } from 'lucide-react';
import { IMAGES } from '@/lib/constants';

export default function About() {
  return (
    <div>
      <section className="relative h-64 overflow-hidden">
        <img src={IMAGES.stationHouse} alt="Radio Karn" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B4D2B]/90 to-[#0B4D2B]/50 flex items-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">About Radio Karn</h1>
            <p className="text-lg text-white/70 max-w-2xl">The Voice of Peace broadcasting from Karnplay City, Nimba County, Liberia since 2005.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src={IMAGES.studio} alt="Radio Karn Studio" className="rounded-xl w-full h-[400px] object-cover" />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Radio Karn Voice of Peace 102.5 FM was established in 2005 as a community radio station serving the people of Karnplay City and the broader Nimba County. Founded in the aftermath of Liberia's civil conflict, the station was created with a singular mission: to be a voice of peace, reconciliation, and development.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Over two decades, Radio Karn has grown into one of the most trusted media outlets in Nimba County, reaching over 500,000 listeners across the region. We broadcast in English and local languages, ensuring that critical information reaches every community.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our programming covers news, education, health, agriculture, sports, entertainment, and religion — reflecting the diverse needs and interests of the communities we serve.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Radio, label: 'Years Broadcasting', value: '20+' },
              { icon: Users, label: 'Listeners', value: '500K+' },
              { icon: Award, label: 'Awards Won', value: '12' },
              { icon: Heart, label: 'Community Programs', value: '40+' },
            ].map((stat) => (
              <div key={stat.label} className="card p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-[#0B4D2B]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#0B4D2B]">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              To provide reliable, accurate, and timely information to the people of Nimba County and Liberia, promoting peace, education, health awareness, and community development through quality broadcasting.
            </p>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To be the leading community radio station in Liberia, recognized for excellence in broadcasting, commitment to peace, and service to the public good.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <div className="space-y-4">
              {[
                { title: 'Integrity', desc: 'We report the truth with accuracy and fairness.' },
                { title: 'Community', desc: 'We serve the people of Nimba County above all.' },
                { title: 'Excellence', desc: 'We strive for quality in everything we broadcast.' },
                { title: 'Peace', desc: 'We promote unity and reconciliation through our programming.' },
              ].map((v) => (
                <div key={v.title} className="card p-5">
                  <h3 className="font-serif text-lg font-bold text-[#0B4D2B]">{v.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-2 text-center">Our Station</h2>
          <p className="text-gray-500 text-center mb-8">A glimpse inside Radio Karn's studios and facilities</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[IMAGES.studio, IMAGES.studio1, IMAGES.radioStudio1, IMAGES.radioStudio2].map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img src={img} alt="Station" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="card p-6 flex items-center justify-center gap-3 text-gray-600">
          <MapPin className="w-5 h-5 text-[#C9A227]" />
          <span>Karnplay City, Nimba County, Republic of Liberia</span>
        </div>
      </section>
    </div>
  );
}
