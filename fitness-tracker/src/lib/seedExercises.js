// Curated starter exercise library used to seed new users and to top up
// existing users' libraries. Categories must match CATEGORY_OPTIONS in
// ./categories.js (lowercase). This is the single source of truth for the
// pre-loaded list — edit here to add/remove starter exercises.
//
// Naming standard (checked against free-exercise-db, an open public-domain
// exercise database: https://github.com/yuhonas/free-exercise-db):
//   - Free weights and cables start with the equipment:
//     "Barbell Back Squat", "Dumbbell Hammer Curl", "Cable Face Pull".
//   - Machines and bodyweight moves are named after the machine or move:
//     "Leg Press", "Lat Pulldown", "Pull-Up".
//   - Singular, hyphens only in set terms ("Pull-Up", "Close-Grip").
// Muscle groups follow free-exercise-db's primary muscle for each move.
//
// trackType (optional) says how the exercise is measured; without it the
// category default applies (see defaultTrackTypeForCategory in trackTypes.js).
// Renaming here only changes what NEW users get: existing libraries keep their
// own names, and the "add starter exercises" button matches by meaning, not
// exact spelling, so it won't add duplicates under the new names.

export const SEED_EXERCISES = [
  // Chest
  { name: 'Barbell Bench Press', category: 'chest' },
  { name: 'Barbell Incline Bench Press', category: 'chest' },
  { name: 'Barbell Decline Bench Press', category: 'chest' },
  { name: 'Dumbbell Bench Press', category: 'chest' },
  { name: 'Dumbbell Incline Bench Press', category: 'chest' },
  { name: 'Dumbbell Fly', category: 'chest' },
  { name: 'Dumbbell Incline Fly', category: 'chest' },
  { name: 'Cable Fly', category: 'chest' },
  { name: 'Cable Crossover', category: 'chest' },
  { name: 'Pec Deck', category: 'chest' },
  { name: 'Machine Chest Press', category: 'chest' },
  { name: 'Smith Machine Bench Press', category: 'chest' },
  { name: 'Push-Up', category: 'chest' },
  { name: 'Incline Push-Up', category: 'chest' },
  { name: 'Chest Dip', category: 'chest' },
  { name: 'Landmine Press', category: 'chest' },

  // Back
  { name: 'Barbell Deadlift', category: 'back' },
  { name: 'Pull-Up', category: 'back' },
  { name: 'Chin-Up', category: 'back' },
  { name: 'Lat Pulldown', category: 'back' },
  { name: 'Wide-Grip Lat Pulldown', category: 'back' },
  { name: 'Close-Grip Lat Pulldown', category: 'back' },
  { name: 'Barbell Bent-Over Row', category: 'back' },
  { name: 'Barbell Pendlay Row', category: 'back' },
  { name: 'Dumbbell Bent-Over Row', category: 'back' },
  { name: 'Dumbbell Single-Arm Row', category: 'back' },
  { name: 'Cable Seated Row', category: 'back' },
  { name: 'T-Bar Row', category: 'back' },
  { name: 'Dumbbell Chest-Supported Row', category: 'back' },
  { name: 'Machine Row', category: 'back' },
  { name: 'Cable Straight-Arm Pulldown', category: 'back' },
  { name: 'Barbell Rack Pull', category: 'back' },
  { name: 'Back Extension', category: 'back' },

  // Shoulders
  { name: 'Barbell Overhead Press', category: 'shoulders' },
  { name: 'Dumbbell Seated Shoulder Press', category: 'shoulders' },
  { name: 'Dumbbell Arnold Press', category: 'shoulders' },
  { name: 'Machine Shoulder Press', category: 'shoulders' },
  { name: 'Dumbbell Lateral Raise', category: 'shoulders' },
  { name: 'Cable Lateral Raise', category: 'shoulders' },
  { name: 'Machine Lateral Raise', category: 'shoulders' },
  { name: 'Dumbbell Front Raise', category: 'shoulders' },
  { name: 'Dumbbell Rear Delt Fly', category: 'shoulders' },
  { name: 'Reverse Pec Deck', category: 'shoulders' },
  { name: 'Cable Face Pull', category: 'shoulders' },
  { name: 'Barbell Upright Row', category: 'shoulders' },
  { name: 'Barbell Shrug', category: 'shoulders' },
  { name: 'Dumbbell Shrug', category: 'shoulders' },

  // Biceps
  { name: 'Barbell Curl', category: 'biceps' },
  { name: 'EZ-Bar Curl', category: 'biceps' },
  { name: 'Dumbbell Curl', category: 'biceps' },
  { name: 'Dumbbell Alternating Curl', category: 'biceps' },
  { name: 'Dumbbell Hammer Curl', category: 'biceps' },
  { name: 'Dumbbell Incline Curl', category: 'biceps' },
  { name: 'EZ-Bar Preacher Curl', category: 'biceps' },
  { name: 'Dumbbell Concentration Curl', category: 'biceps' },
  { name: 'Cable Curl', category: 'biceps' },
  { name: 'Dumbbell Spider Curl', category: 'biceps' },

  // Triceps
  { name: 'Barbell Close-Grip Bench Press', category: 'triceps' },
  { name: 'Cable Tricep Pushdown', category: 'triceps' },
  { name: 'Cable Rope Pushdown', category: 'triceps' },
  { name: 'Cable Overhead Tricep Extension', category: 'triceps' },
  { name: 'Dumbbell Overhead Tricep Extension', category: 'triceps' },
  { name: 'EZ-Bar Skull Crusher', category: 'triceps' },
  { name: 'Tricep Dip', category: 'triceps' },
  { name: 'Bench Dip', category: 'triceps' },
  { name: 'Dumbbell Tricep Kickback', category: 'triceps' },
  { name: 'Diamond Push-Up', category: 'triceps' },

  // Legs
  { name: 'Barbell Back Squat', category: 'legs' },
  { name: 'Barbell Front Squat', category: 'legs' },
  { name: 'Smith Machine Squat', category: 'legs' },
  { name: 'Dumbbell Goblet Squat', category: 'legs' },
  { name: 'Leg Press', category: 'legs' },
  { name: 'Hack Squat', category: 'legs' },
  { name: 'Dumbbell Bulgarian Split Squat', category: 'legs' },
  { name: 'Dumbbell Walking Lunge', category: 'legs' },
  { name: 'Dumbbell Lunge', category: 'legs' },
  { name: 'Dumbbell Step-Up', category: 'legs' },
  { name: 'Barbell Romanian Deadlift', category: 'legs' },
  { name: 'Barbell Stiff-Leg Deadlift', category: 'legs' },
  { name: 'Barbell Sumo Deadlift', category: 'legs' },
  { name: 'Barbell Good Morning', category: 'legs' },
  { name: 'Leg Extension', category: 'legs' },
  { name: 'Lying Leg Curl', category: 'legs' },
  { name: 'Seated Leg Curl', category: 'legs' },
  { name: 'Barbell Hip Thrust', category: 'legs' },
  { name: 'Glute Bridge', category: 'legs' },
  { name: 'Standing Calf Raise', category: 'legs' },
  { name: 'Seated Calf Raise', category: 'legs' },
  { name: 'Calf Press', category: 'legs' },

  // Abs
  { name: 'Plank', category: 'abs', trackType: 'time' },
  { name: 'Side Plank', category: 'abs', trackType: 'time' },
  { name: 'Crunch', category: 'abs' },
  { name: 'Bicycle Crunch', category: 'abs' },
  { name: 'Cable Crunch', category: 'abs' },
  { name: 'Sit-Up', category: 'abs' },
  { name: 'Hanging Leg Raise', category: 'abs' },
  { name: 'Lying Leg Raise', category: 'abs' },
  { name: 'Russian Twist', category: 'abs' },
  { name: 'Mountain Climber', category: 'abs' },
  { name: 'Ab Wheel Rollout', category: 'abs' },
  { name: 'V-Up', category: 'abs' },
  { name: 'Flutter Kick', category: 'abs' },
  { name: 'Dead Bug', category: 'abs' },

  // Mobility
  { name: 'Foam Rolling', category: 'mobility' },
  { name: 'Cat-Cow Stretch', category: 'mobility' },
  { name: 'Hip Flexor Stretch', category: 'mobility' },
  { name: 'Hamstring Stretch', category: 'mobility' },
  { name: 'Shoulder Dislocate', category: 'mobility' },
  { name: 'Thoracic Rotation', category: 'mobility' },
  { name: "World's Greatest Stretch", category: 'mobility' },
  { name: 'Pigeon Pose', category: 'mobility' },
  { name: 'Couch Stretch', category: 'mobility' },
  { name: '90/90 Hip Stretch', category: 'mobility' },
  { name: "Child's Pose", category: 'mobility' },
  { name: 'Downward Dog', category: 'mobility' },

  // Hyrox: the 8 race stations plus the runs between them.
  // Race standards (Open, men / women) for reference when logging:
  //   Running 8 × 1 km · SkiErg 1000 m · Sled Push 50 m (152 / 102 kg incl. sled)
  //   Sled Pull 50 m (103 / 78 kg incl. sled) · Burpee Broad Jump 80 m
  //   Rowing 1000 m · Farmers Carry 200 m (2 × 24 / 2 × 16 kg)
  //   Sandbag Lunge 100 m (20 / 10 kg) · Wall Ball 100 reps (6 / 4 kg)
  // Keep this list in step with supabase/migrations/016_hyrox_exercises.sql.
  { name: 'Running', category: 'hyrox', trackType: 'distance_time' },
  { name: 'SkiErg', category: 'hyrox', trackType: 'distance_time' },
  { name: 'Sled Push', category: 'hyrox', trackType: 'weight_distance_time' },
  { name: 'Sled Pull', category: 'hyrox', trackType: 'weight_distance_time' },
  { name: 'Burpee Broad Jump', category: 'hyrox', trackType: 'distance_time' },
  { name: 'Rowing', category: 'hyrox', trackType: 'distance_time' },
  { name: 'Farmers Carry', category: 'hyrox', trackType: 'weight_distance_time' },
  { name: 'Sandbag Lunge', category: 'hyrox', trackType: 'weight_distance_time' },
  { name: 'Wall Ball', category: 'hyrox', trackType: 'weight_reps' },
];
