import React from 'react';
import { Activity, AlertTriangle, CheckCircle2, Database, ShieldCheck, Thermometer } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface MockupShowcaseProps {
  slug: string;
}

export const MockupShowcase: React.FC<MockupShowcaseProps> = ({ slug }) => {
  const { lang } = useLanguage();

  if (slug === 'emr-simrs') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0e1c2f]">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0b192c] px-4 py-2.5 text-xs text-white dark:border-slate-800">
          <div className="flex items-center gap-2 font-mono">
            <Database className="h-3.5 w-3.5 text-blue-400" />
            <span>EMR / SIMRS — Conceptual Workflow Mockup (Dummy Data)</span>
          </div>
          <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
            0 Real Patient Data
          </span>
        </div>

        <div className="grid gap-4 p-5 md:grid-cols-3">
          {[
            {
              unit: 'Kamar Operasi (OK)',
              code: 'MOD-OK-01',
              fields: ['Asesmen Pra-Operasi (Dummy)', 'Checklist Keselamatan Bedah', 'Validasi Tim OK & Oracle Sync'],
              status: 'Active Module',
            },
            {
              unit: 'Unit Hemodialisa (HD)',
              code: 'MOD-HD-02',
              fields: ['Catatan Sesi Dialisis (Dummy)', 'Parameter Observasi Berkala', 'Integrasi Kunjungan SIMRS'],
              status: 'Active Module',
            },
            {
              unit: 'Unit Gizi Klinis',
              code: 'MOD-GZ-03',
              fields: ['Skrining Gizi & ADIME (Dummy)', 'Intervensi Diet Terstruktur', 'Sinkronisasi Kelengkapan KLPCM'],
              status: 'Active Module',
            },
          ].map((m) => (
            <div
              key={m.code}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#152842]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  {m.code}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3 w-3" />
                  {m.status}
                </span>
              </div>
              <h4 className="mt-1.5 font-display text-sm font-bold text-[#0b192c] dark:text-white">
                {m.unit}
              </h4>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {m.fields.map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-blue-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === 'smart-egg-incubator') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0e1c2f]">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0b192c] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-2 font-mono">
            <Thermometer className="h-3.5 w-3.5 text-blue-400" />
            <span>Smart Egg Incubator — Desa Muntang Impact &amp; Telemetry Summary</span>
          </div>
          <span className="font-mono text-[10px] text-blue-300">DOI: 10.59025/a95a4s30</span>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-3">
          <div className="rounded-xl bg-blue-50 p-4 text-center dark:bg-blue-950/50">
            <div className="font-display text-2xl font-bold text-blue-700 dark:text-blue-300">
              46% → 91%
            </div>
            <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              {lang === 'id' ? 'Peningkatan Pemahaman Peserta' : 'Comprehension Gain'}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50 p-4 text-center dark:bg-emerald-950/50">
            <div className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-300">
              3,69 / 4,00
            </div>
            <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              {lang === 'id' ? 'Skor Kepuasan Peserta' : 'Participant Satisfaction'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-100 p-4 text-center dark:bg-[#152842]">
            <div className="font-display text-2xl font-bold text-[#0b192c] dark:text-white">
              37.5°C / 60%
            </div>
            <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              {lang === 'id' ? 'Target Kontrol Otomatis (Dummy)' : 'Auto-Control Target (Dummy)'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback conceptual mobile mockup (e.g., Monitoring Mujaer)
  return (
    <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border-4 border-slate-800 bg-white shadow-md dark:border-slate-700 dark:bg-[#0e1c2f]">
      <div className="flex items-center justify-between bg-[#0b192c] px-4 py-3 text-xs text-white">
        <span className="font-display font-semibold">Monitoring Mujaer (Dummy UI)</span>
        <Activity className="h-4 w-4 text-emerald-400" />
      </div>
      <div className="space-y-3 p-4">
        <div className="rounded-xl bg-emerald-50 p-3 text-center dark:bg-emerald-950/50">
          <div className="text-[11px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
            Status Kolam · Firebase RTDB
          </div>
          <div className="mt-0.5 font-display text-lg font-bold text-emerald-800 dark:text-emerald-200">
            KONDISI NORMAL
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-center">
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
            <div className="text-[11px] text-slate-500">pH Air</div>
            <div className="font-mono text-lg font-bold text-[#0b192c] dark:text-white">7.1</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
            <div className="text-[11px] text-slate-500">Suhu Kolam</div>
            <div className="font-mono text-lg font-bold text-[#0b192c] dark:text-white">27.4°C</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
            <div className="text-[11px] text-slate-500">TDS</div>
            <div className="font-mono text-lg font-bold text-[#0b192c] dark:text-white">320 ppm</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
            <div className="text-[11px] text-slate-500">Alert Service</div>
            <div className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-600">
              <AlertTriangle className="h-3 w-3" /> Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
