import React, { useState, useMemo, useEffect } from 'react';
import {
  Flame,
  Search,
  Calendar,
  Clock,
} from 'lucide-react';
import { CityInfo, AyanamshaMode, Language } from '../types/kalayantra';
import { DEFAULT_CITY } from '../engine/kosha';
import { calculatePanchanga } from '../engine/panchanga';
import { formatDateFull } from '../engine/astronomy';
import { getBackendBaseUrl } from '../engine/backendApi';

interface FestivalDirectoryViewProps {
  currentDate?: Date;
  city?: CityInfo;
  ayanamsha?: AyanamshaMode;
  language?: Language;
}

interface DirectoryEntry {
  key: string;
  date: Date;
  dateMs: number;
  name: string;
  type: string;
  listId: string;
  listName: string;
  color: string;
  masa: string;
  paksha: string;
  tithi: string;
  description: string;
}

function parseDDMMYYYY(s: string): Date | null {
  const parts = String(s || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  return new Date(parts[2], parts[1] - 1, parts[0], 12, 0, 0);
}

export const FestivalDirectoryView: React.FC<FestivalDirectoryViewProps> = ({
  currentDate = new Date(),
  city = DEFAULT_CITY,
  ayanamsha = 'lahiri',
  language = 'en',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedList, setSelectedList] = useState<string>('all');
  const [startMode, setStartMode] = useState<'today' | 'ugadi'>('today');
  const [rawEntries, setRawEntries] = useState<DirectoryEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const refYear = currentDate.getFullYear();

  // Fetch two consecutive years from KalaSetu so both "From Today" (next 365d) and "From Ugadi" span cleanly
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const base = getBackendBaseUrl();
    const yearsToFetch = [refYear, refYear + 1];

    Promise.all(
      yearsToFetch.map(async (yr) => {
        const params = new URLSearchParams({
          year: String(yr),
          lat: String(city.lat),
          lon: String(city.lon),
          alt: String(city.alt || 0),
          tz: String(city.tz),
          lang: language,
          list_id: 'all',
        });
        const resp = await fetch(`${base}/festivals?${params.toString()}`);
        if (!resp.ok) return [];
        const data = await resp.json();
        return Array.isArray(data.festivals) ? data.festivals : [];
      })
    )
      .then((results) => {
        if (cancelled) return;
        const flat: DirectoryEntry[] = [];
        const seen = new Set<string>();
        for (const list of results) {
          for (const item of list) {
            const d = parseDDMMYYYY(item.date);
            if (!d) continue;
            const listId = String(item.list_id || 'common_festivals').toLowerCase();
            // Never show private list, and exclude Anadhyayana / Amritasiddhi Yoga from Festivals & Vratas
            if (listId === 'private' || listId === 'common_yogas') continue;
            const tLower = String(item.type || '').toLowerCase();
            if (tLower === 'anadhyayana' || tLower === 'yoga') continue;
            const dedup = `${item.date}|${item.name}`;
            if (seen.has(dedup)) continue;
            seen.add(dedup);
            flat.push({
              key: dedup,
              date: d,
              dateMs: d.getTime(),
              name: String(item.name || ''),
              type: String(item.type || 'Festival'),
              listId,
              listName: String(item.list_name || 'Festivals'),
              color: String(item.color || '#10b981'),
              masa: String(item.masa || ''),
              paksha: String(item.paksha || ''),
              tithi: String(item.tithi || ''),
              description: String(item.description || ''),
            });
          }
        }
        flat.sort((a, b) => a.dateMs - b.dateMs);
        setRawEntries(flat);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        // Offline fallback: scan 366 days from today
        const fallback: DirectoryEntry[] = [];
        const start = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 12, 0, 0);
        for (let i = 0; i < 366; i++) {
          const d = new Date(start.getTime() + i * 86400000);
          const p = calculatePanchanga(d, city, 'udaya', ayanamsha);
          for (const f of p.festivals) {
            fallback.push({
              key: `${p.dateStr}|${f.name}`,
              date: d,
              dateMs: d.getTime(),
              name: f.name,
              type: f.type,
              listId: f.type === 'Sankranti' ? 'common_sankrantis' : (f.type === 'Ekadashi' || f.type === 'Vrata') ? 'common_vratas' : 'common_festivals',
              listName: f.type,
              color: f.color,
              masa: p.lunarMonth,
              paksha: p.tithi.paksha,
              tithi: p.tithi.name,
              description: f.description,
            });
          }
        }
        fallback.sort((a, b) => a.dateMs - b.dateMs);
        setRawEntries(fallback);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [refYear, city, ayanamsha, language]);

  // Compute chronological window: either From Today (+365d) or From Ugadi (Ugadi -> next Ugadi)
  const { windowedEntries, windowLabel } = useMemo(() => {
    const todayNoon = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 12, 0, 0).getTime();

    if (startMode === 'ugadi') {
      const ugadis = rawEntries.filter((e) => {
        const n = e.name.toLowerCase();
        return n.includes('yugadi') || n.includes('ugadi') || n.includes('gudi padwa');
      });
      // Pick the most recent Ugadi <= today, or the first Ugadi in the list
      let startUgadi = ugadis.filter((u) => u.dateMs <= todayNoon).pop() || ugadis[0];
      if (startUgadi) {
        const nextUgadi = ugadis.find((u) => u.dateMs > startUgadi.dateMs + 200 * 86400000);
        const endMs = nextUgadi ? nextUgadi.dateMs - 86400000 : startUgadi.dateMs + 365 * 86400000;
        return {
          windowedEntries: rawEntries.filter((e) => e.dateMs >= startUgadi.dateMs && e.dateMs <= endMs),
          windowLabel: `Samvatsara from Ugadi (${formatDateFull(startUgadi.date)})`,
        };
      }
    }

    const endMs = todayNoon + 365 * 86400000;
    return {
      windowedEntries: rawEntries.filter((e) => e.dateMs >= todayNoon && e.dateMs <= endMs),
      windowLabel: `Upcoming 12 Months from ${formatDateFull(currentDate)}`,
    };
  }, [rawEntries, startMode, currentDate]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return windowedEntries.filter((e) => {
      const matchesList = selectedList === 'all' || e.listId === selectedList;
      const matchesSearch =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q) ||
        e.masa.toLowerCase().includes(q) ||
        e.tithi.toLowerCase().includes(q) ||
        formatDateFull(e.date).toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q);
      return matchesList && matchesSearch;
    });
  }, [windowedEntries, selectedList, searchQuery]);

  const filterPills = [
    { id: 'all', label: 'All' },
    { id: 'common_festivals', label: 'Festivals' },
    { id: 'common_vratas', label: 'Vratas' },
    { id: 'common_sankrantis', label: 'Sankrantis' },
    { id: 'custom', label: 'My Custom Tithis' },
    { id: 'family', label: 'Family Functions' },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header Banner with From Today / From Ugadi toggle */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-amber-500/20 text-amber-300 font-semibold px-2.5 py-0.5 rounded-full border border-amber-500/40 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                Festivals, Vratas &amp; Sankrantis
              </span>
              <span className="text-xs text-slate-400">{city.name}</span>
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-100">
              {windowLabel}
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Listed in strict chronological order with exact dates and lunar Tithis.
            </p>
          </div>

          <div className="flex items-center bg-slate-950/80 border border-slate-700 rounded-xl p-1 shrink-0 self-start">
            <button
              onClick={() => setStartMode('today')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                startMode === 'today'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              From Today
            </button>
            <button
              onClick={() => setStartMode('ugadi')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                startMode === 'ugadi'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              From Ugadi
            </button>
          </div>
        </div>
      </div>

      {/* 2. Search & Category Filter Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by festival name, Ekadashi, Sankranti, month, or date (e.g. 'Deepavali', 'December')..."
            className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {filterPills.map((pill) => (
            <button
              key={pill.id}
              onClick={() => setSelectedList(pill.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedList === pill.id
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Chronological List */}
      {loading ? (
        <div className="text-center py-12 text-slate-400 text-xs flex items-center justify-center gap-2">
          <Clock className="w-4 h-4 animate-spin text-amber-400" />
          <span>Calculating chronological festival calendar...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-400">
          No festivals or vratas match your filter.
        </div>
      ) : (
        <div className="space-y-2">
          <div className="text-xs text-slate-400 px-1">
            Showing {filtered.length} observances in chronological order
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.map((item) => (
              <div
                key={item.key}
                className="bg-slate-900/90 border rounded-xl p-4 shadow-md flex flex-col justify-between gap-2"
                style={{ borderColor: `${item.color}40` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block shrink-0 mt-1"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <h3 className="font-heading font-bold text-sm text-slate-100">
                        {item.name}
                      </h3>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {item.masa} {item.paksha} {item.tithi} • {item.listName}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                    <Calendar className="w-3 h-3" />
                    {formatDateFull(item.date)}
                  </span>
                </div>
                {item.description && (
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
