import React, { useEffect, useState, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import { fetchAllRows } from '../lib/fetchAll';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Trophy, TrendingUp } from 'lucide-react';
import { CATEGORY_COLORS, MUSCLE_GROUPS } from '../lib/categories';
import { effectiveWeight } from '../lib/bodyWeight';
import { useBodyWeights } from '../hooks/useBodyWeights';
import { formatDuration } from '../lib/trackTypes';
import { estimate1RM } from '../lib/personalRecords';
import { friendlyDbError } from '../lib/foodEntries';
import { format, parseISO } from 'date-fns';

const UNIT_TO_METERS = { km: 1000, mi: 1609.34, m: 1 };

export default function PersonalRecords() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeGroup, setActiveGroup] = useState('All');
  const [error, setError] = useState('');
  const [bodyWeights] = useBodyWeights();

  useEffect(() => {
    async function fetchRecords() {
      if (!user) return;
      setLoading(true);
      setError('');
      try {
        // Every set ever logged, with its workout's date attached by the
        // database (an inner join) rather than by fetching every workout row
        // first and listing all their ids in the URL. Paged past Supabase's
        // 1000-row cap, and fetched alongside the exercise list.
        const [sets, { data: exercises, error: exErr }] = await Promise.all([
          fetchAllRows(() => supabase
            .from('workout_sets')
            .select('id, exercise_name, weight_kg, reps, distance, distance_unit, duration_seconds, workouts!inner(date, user_id)')
            .eq('workouts.user_id', user.id)),
          supabase
            .from('exercises')
            .select('name, category, track_type')
            .eq('user_id', user.id),
        ]);
        if (exErr) throw exErr;
        if (!sets || sets.length === 0) { setRecords([]); return; }

        const catMap = {};
        const trackMap = {};
        (exercises || []).forEach((ex) => {
          catMap[ex.name.toLowerCase()] = ex.category || '';
          trackMap[ex.name.toLowerCase()] = ex.track_type || 'weight_reps';
        });

        // Calculate best e1RM/weight/reps (weight & reps exercises) and best
        // duration/distance (time and distance exercises) per exercise
        const byExercise = {};
        sets.forEach((s) => {
          const date = s.workouts?.date;
          if (!date) return;
          const name = s.exercise_name;
          if (!byExercise[name]) {
            byExercise[name] = {
              bestE1RM: 0, bestWeight: 0, bestReps: 0, bestE1RMDate: null,
              bestDuration: 0, bestDurationDate: null,
              bestDistance: 0, bestDistanceUnit: null, bestDistanceMeters: 0, bestDistanceDate: null,
              // Sleds and carries: heaviest load and quickest time
              heaviestLoad: 0, fastestDuration: 0, fastestDurationDate: null,
            };
          }
          const rec = byExercise[name];

          if ((s.weight_kg || 0) > rec.heaviestLoad) rec.heaviestLoad = s.weight_kg;
          if (s.duration_seconds > 0 && (!rec.fastestDuration || s.duration_seconds < rec.fastestDuration)) {
            rec.fastestDuration = s.duration_seconds;
            rec.fastestDurationDate = date;
          }

          const effW = effectiveWeight(s.weight_kg, s.reps, date, bodyWeights);
          const reps = s.reps || 0;
          // No reps means no lift to estimate from, so it sets no record.
          const e1rm = estimate1RM(effW, reps);
          if (e1rm > rec.bestE1RM) {
            rec.bestE1RM = e1rm;
            rec.bestE1RMDate = date;
          }
          if (effW > rec.bestWeight) rec.bestWeight = effW;
          if (reps > rec.bestReps) rec.bestReps = reps;

          const duration = s.duration_seconds || 0;
          if (duration > rec.bestDuration) {
            rec.bestDuration = duration;
            rec.bestDurationDate = date;
          }

          const distance = s.distance || 0;
          const unit = s.distance_unit || 'km';
          const distanceMeters = distance * (UNIT_TO_METERS[unit] || 1000);
          if (distanceMeters > rec.bestDistanceMeters) {
            rec.bestDistanceMeters = distanceMeters;
            rec.bestDistance = distance;
            rec.bestDistanceUnit = unit;
            rec.bestDistanceDate = date;
          }
        });

        const result = Object.entries(byExercise)
          .map(([name, rec]) => ({
            name,
            category: catMap[name.toLowerCase()] || '',
            trackType: trackMap[name.toLowerCase()] || 'weight_reps',
            ...rec,
          }))
          .filter((r) => r.bestE1RM > 0 || r.bestDuration > 0 || r.bestDistanceMeters > 0)
          .sort((a, b) => {
            if (b.bestE1RM !== a.bestE1RM) return b.bestE1RM - a.bestE1RM;
            if (b.bestDuration !== a.bestDuration) return b.bestDuration - a.bestDuration;
            return b.bestDistanceMeters - a.bestDistanceMeters;
          });

        setRecords(result);
      } catch (err) {
        setError(friendlyDbError(err, 'your records'));
        setRecords([]);
      } finally {
        setLoading(false);
      }
    }
    fetchRecords();
  }, [user, bodyWeights]);

  const filtered = useMemo(() => {
    const group = MUSCLE_GROUPS.find((g) => g.label === activeGroup);
    if (!group || !group.categories) return records;
    return records.filter((r) => group.categories.includes((r.category || '').toLowerCase()));
  }, [records, activeGroup]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-1">
        <Trophy className="w-5 h-5 text-amber-400" />
        <h1 className="text-2xl font-bold text-zinc-100">Personal Records</h1>
      </div>
      <p className="text-zinc-500 text-sm mb-6">All-time bests per exercise</p>

      {/* Filter tabs */}
      <div className="flex gap-1.5 flex-wrap mb-5 overflow-x-auto pb-1">
        {MUSCLE_GROUPS.map((g) => (
          <button
            key={g.label}
            onClick={() => setActiveGroup(g.label)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors flex-shrink-0 ${
              activeGroup === g.label
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 bg-rose-950/40 border border-rose-900/60 text-rose-200 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-40 text-zinc-400">Loading…</div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-40 text-zinc-500 gap-2">
          <TrendingUp className="w-8 h-8 opacity-40" />
          <p className="text-sm">No records yet — log some workouts first.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((rec, idx) => {
            const cat = (rec.category || '').toLowerCase();
            const color = CATEGORY_COLORS[cat] || null;
            return (
              <button
                key={rec.name}
                onClick={() => navigate(`/exercises/${encodeURIComponent(rec.name)}`, { state: { from: '/records' } })}
                className="w-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/50 rounded-2xl px-4 py-3.5 text-left transition-colors"
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="text-zinc-600 text-xs w-5 text-center flex-shrink-0 font-medium">#{idx + 1}</span>
                  {color && <span className={`w-2 h-2 rounded-full flex-shrink-0 ${color.dot}`} />}
                  <span className="text-zinc-100 font-semibold text-sm flex-1 truncate">{rec.name}</span>
                  {color && (
                    <span className={`text-xs px-1.5 py-0.5 rounded border ${color.badge} font-medium flex-shrink-0`}>
                      {color.label}
                    </span>
                  )}
                </div>
                {rec.trackType === 'time' ? (
                  <div className="ml-7">
                    <p className="text-zinc-600 text-xs mb-0.5">Best time</p>
                    <p className="text-amber-400 font-bold text-base leading-none">{formatDuration(rec.bestDuration)}</p>
                  </div>
                ) : rec.trackType === 'weight_distance_time' ? (
                  <div className="grid grid-cols-3 gap-3 ml-7">
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Fastest</p>
                      <p className="text-amber-400 font-bold text-base leading-none">
                        {rec.fastestDuration ? formatDuration(rec.fastestDuration) : '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Heaviest</p>
                      <p className="text-zinc-200 font-semibold text-base leading-none">
                        {rec.heaviestLoad}<span className="text-zinc-500 text-xs font-normal ml-0.5">kg</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Longest</p>
                      <p className="text-zinc-200 font-semibold text-base leading-none">
                        {rec.bestDistance}<span className="text-zinc-500 text-xs font-normal ml-0.5">{rec.bestDistanceUnit}</span>
                      </p>
                    </div>
                  </div>
                ) : rec.trackType === 'distance_time' ? (
                  <div className="grid grid-cols-2 gap-3 ml-7">
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Best distance</p>
                      <p className="text-amber-400 font-bold text-base leading-none">
                        {rec.bestDistance}<span className="text-zinc-500 text-xs font-normal ml-0.5">{rec.bestDistanceUnit}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Best time</p>
                      <p className="text-zinc-200 font-semibold text-base leading-none">{formatDuration(rec.bestDuration)}</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-3 ml-7">
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Est. 1RM</p>
                      <p className="text-amber-400 font-bold text-base leading-none">
                        {rec.bestE1RM}<span className="text-zinc-500 text-xs font-normal ml-0.5">kg</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Best weight</p>
                      <p className="text-zinc-200 font-semibold text-base leading-none">
                        {rec.bestWeight}<span className="text-zinc-500 text-xs font-normal ml-0.5">kg</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-600 text-xs mb-0.5">Most reps</p>
                      <p className="text-zinc-200 font-semibold text-base leading-none">
                        {rec.bestReps}<span className="text-zinc-500 text-xs font-normal ml-0.5">reps</span>
                      </p>
                    </div>
                  </div>
                )}
                {(() => {
                  const prDate = rec.trackType === 'time' ? rec.bestDurationDate
                    : rec.trackType === 'weight_distance_time' ? (rec.fastestDurationDate || rec.bestDistanceDate)
                    : rec.trackType === 'distance_time' ? (rec.bestDurationDate || rec.bestDistanceDate)
                    : rec.bestE1RMDate;
                  return prDate && (
                    <p className="text-zinc-700 text-xs mt-2 ml-7">{format(parseISO(prDate), 'MMM d, yyyy')}</p>
                  );
                })()}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
