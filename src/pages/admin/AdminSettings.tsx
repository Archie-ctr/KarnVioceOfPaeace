import { useState, useEffect } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { supabase } from '@/lib/supabase';
import { Save, Settings as SettingsIcon } from 'lucide-react';

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase.from('settings').select('*').then(({ data }) => {
      const map: Record<string, string> = {};
      (data || []).forEach((s: any) => map[s.key] = s.value);
      setSettings(map);
      setLoading(false);
    });
  }, []);

  const save = async () => {
    for (const [key, value] of Object.entries(settings)) {
      await supabase.from('settings').upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading settings...</div>;

  const fields = [
    { key: 'station_name', label: 'Station Name' },
    { key: 'frequency', label: 'Frequency' },
    { key: 'city', label: 'City' },
    { key: 'county', label: 'County' },
    { key: 'country', label: 'Country' },
    { key: 'founded_year', label: 'Founded Year' },
    { key: 'tagline', label: 'Tagline' },
    { key: 'stream_url', label: 'Stream URL' },
    { key: 'contact_email', label: 'Contact Email' },
    { key: 'contact_phone', label: 'Contact Phone' },
    { key: 'facebook', label: 'Facebook URL' },
    { key: 'twitter', label: 'Twitter URL' },
  ];

  return (
    <div>
      <PageHeader title="Settings" subtitle="Station configuration and preferences" action={
        <button onClick={save} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      } />

      {saved && <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg mb-6 text-sm">Settings saved successfully.</div>}

      <div className="card p-6 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center">
            <SettingsIcon className="w-5 h-5 text-[#0B4D2B]" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-gray-900">Station Information</h3>
            <p className="text-sm text-gray-500">General station details and contact info</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">{field.label}</label>
              <input
                type="text"
                value={settings[field.key] || ''}
                onChange={(e) => setSettings({...settings, [field.key]: e.target.value})}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
