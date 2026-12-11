// On/off switches for parts of the app.
//
// FOOD_TRACKING_ENABLED: FitTrack's own food logger (Today's Food tab, My Foods,
// food charts on Trends, Calendar and Stats). It is switched off for now while
// calorie tracking happens in a separate app (see the Food page, src/pages/Food.jsx).
// All the code and data are kept: set this to true to bring it all back.
export const FOOD_TRACKING_ENABLED = false;

// The calorie app the Food page points to.
export const CALORIE_APP = {
  name: 'OpenMacro',
  blurb: 'A free, open-source nutrition coach for Android. Calorie and macro targets that adapt to you, fast logging (even from a photo), and your data stays on your phone.',
  downloadUrl: 'https://github.com/SilverCrocus/OpenMacro/releases/latest',
  aboutUrl: 'https://github.com/SilverCrocus/OpenMacro/blob/main/README.md',
};
