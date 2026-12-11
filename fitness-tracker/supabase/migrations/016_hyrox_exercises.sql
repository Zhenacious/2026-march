-- Add the Hyrox exercises (8 race stations + running) to every existing
-- account, each with the right way of measuring it:
--   distance_time        — Running, SkiErg, Burpee Broad Jump, Rowing
--   weight_distance_time — Sled Push, Sled Pull, Farmers Carry, Sandbag Lunge
--   weight_reps          — Wall Ball
-- New accounts get the same list from src/lib/seedExercises.js; keep the two in step.
--
-- Safe to re-run: an account that already has an exercise with the same name
-- (any capitalisation) is left alone, so nobody's own entries are changed.
insert into exercises (user_id, name, category, track_type)
select u.id, x.name, 'hyrox', x.track_type
from auth.users u
cross join (values
  ('Running',           'distance_time'),
  ('SkiErg',            'distance_time'),
  ('Sled Push',         'weight_distance_time'),
  ('Sled Pull',         'weight_distance_time'),
  ('Burpee Broad Jump', 'distance_time'),
  ('Rowing',            'distance_time'),
  ('Farmers Carry',     'weight_distance_time'),
  ('Sandbag Lunge',     'weight_distance_time'),
  ('Wall Ball',         'weight_reps')
) as x(name, track_type)
where not exists (
  select 1 from exercises e
  where e.user_id = u.id and lower(e.name) = lower(x.name)
)
on conflict (user_id, name) do nothing;
