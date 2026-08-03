import RadioPlayer from '@/components/RadioPlayer';
import { Radio, Signal, Phone } from 'lucide-react';

export default function LiveRadio() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Live Radio</h1>
          <p className="text-lg text-white/70 max-w-2xl">Listen to Radio Karn Voice of Peace 102.5 FM live from anywhere in the world.</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-16">
        <RadioPlayer />

        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <div className="card p-5 text-center">
            <Signal className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
            <div className="text-sm font-medium text-gray-900">102.5 FM</div>
            <div className="text-xs text-gray-400">Broadcast Frequency</div>
          </div>
          <div className="card p-5 text-center">
            <Radio className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
            <div className="text-sm font-medium text-gray-900">24/7</div>
            <div className="text-xs text-gray-400">Always On Air</div>
          </div>
          <div className="card p-5 text-center">
            <Phone className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
            <div className="text-sm font-medium text-gray-900">+231 77 000 1000</div>
            <div className="text-xs text-gray-400">Studio Line</div>
          </div>
        </div>

        <div className="card p-6 mt-8">
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Listening Tips</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• For the best experience, use headphones or external speakers.</li>
            <li>• If the stream doesn't start, press the play button again.</li>
            <li>• Call our studio line to request songs or share your opinions on air.</li>
            <li>• You can also listen on 102.5 FM if you are in Nimba County.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
