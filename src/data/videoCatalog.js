// VEO 3 VIDEO CATALOG CONFIGURATION
// Single source of truth mapping Learning Group lessons to video assets.
// Compatible with Care Group, Primary, Secondary and Vocational groups.
// See public/media/README.md for step-by-step instructions to add new videos.

export const GROUP_MEDIA_FOLDERS = {
  care: 'care-group',
  primary: 'primary',
  secondary: 'secondary',
  vocational: 'vocational'
};

/**
 * Build a standardized public media path for any lesson video.
 * Example: buildLessonMediaPath({ group: 'care', moduleNumber: 1, lessonNumber: 7, fileName: 'lesson7.mp4' })
 * -> '/media/care-group/module-01/lesson-07/lesson7.mp4'
 */
export const buildLessonMediaPath = ({
  group,
  moduleNumber,
  lessonNumber,
  fileName = 'main-concept.mp4'
}) => {
  const folder = GROUP_MEDIA_FOLDERS[group] || group;
  const modStr = String(moduleNumber).padStart(2, '0');
  const lessonStr = String(lessonNumber).padStart(2, '0');
  return `/media/${folder}/module-${modStr}/lesson-${lessonStr}/${fileName}`;
};

export const VIDEO_CATALOG = {
  'care-m01-l01': [
    {
      id: 'v-care-01-01',
      title_ml: 'പേര് തിരിച്ചറിയൽ വീഡിയോ',
      title_en: 'Name Recognition Demonstration',
      videoUrl: buildLessonMediaPath({ group: 'care', moduleNumber: 1, lessonNumber: 1, fileName: 'main-concept.mp4' }),
      thumbnailUrl: '',
      duration: 180,
      hasOriginalAudio: false,
      description_ml: 'ഒല്ലി കുട്ടികൾക്ക് അവരുടെ പേര് വിളിക്കുമ്പോൾ എങ്ങനെ പ്രതികരിക്കണമെന്ന് കാണിച്ചുതരുന്നു.',
      description_en: 'Ollie demonstrates raising hand and smiling when your name is called in class.'
    }
  ],
  'care-m01-l07': [
    {
      id: 'v-care-01-07',
      title_ml: 'പഴങ്ങൾ പരിചയപ്പെടാം',
      title_en: 'Introduction to Fruits',
      videoUrl: buildLessonMediaPath({ group: 'care', moduleNumber: 1, lessonNumber: 7, fileName: 'lesson7.mp4.mp4' }),
      thumbnailUrl: '',
      duration: 0,
      hasOriginalAudio: true,
      description_ml: 'ആപ്പിൾ, ഓറഞ്ച്, വാഴപ്പഴം, മാമ്പഴം എന്നീ പഴങ്ങളെ ശബ്ദത്തോടും ചിത്രങ്ങളോടും കൂടി പരിചയപ്പെടാം.',
      description_en: 'Meet Apple, Orange, Banana, and Mango with clear Malayalam audio and visuals.'
    }
  ],
  'care-m02-l01': [
    {
      id: 'v-care-02-01',
      title_ml: 'പഴങ്ങളുടെ അത്ഭുത ലോകം',
      title_en: 'Fruit Bowl Exploration',
      videoUrl: buildLessonMediaPath({ group: 'care', moduleNumber: 2, lessonNumber: 1, fileName: 'main-concept.mp4' }),
      thumbnailUrl: '',
      duration: 195,
      hasOriginalAudio: false,
      description_ml: 'വിവിധ വർണ്ണങ്ങളിലുള്ള പഴങ്ങൾ കഴിക്കുന്നതിന്റെ സന്തോഷം ഒല്ലി അവതരിപ്പിക്കുന്നു.',
      description_en: 'Visual joy of tasting colourful fruits and keeping our bowl clean.'
    }
  ],
  'primary-m01-l01': [
    {
      id: 'v-prim-01-01',
      title_ml: 'അക്ഷരങ്ങളുടെ പാട്ട്',
      title_en: 'Malayalam Vowels Song & Shapes',
      videoUrl: buildLessonMediaPath({ group: 'primary', moduleNumber: 1, lessonNumber: 1, fileName: 'main-concept.mp4' }),
      thumbnailUrl: '',
      duration: 240,
      hasOriginalAudio: false,
      description_ml: 'അ, ആ, ഇ, ഈ എന്നീ അക്ഷരങ്ങളുടെ മാന്ത്രിക രൂപങ്ങൾ.',
      description_en: 'Magical visual representation of vowels: Amma, Aana, Ila, and Eecha.'
    }
  ],
  'primary-m02-l01': [
    {
      id: 'v-prim-02-01',
      title_ml: 'എണ്ണൽ വണ്ടി (1 മുതൽ 5 വരെ)',
      title_en: 'Counting Train 1 to 5',
      videoUrl: buildLessonMediaPath({ group: 'primary', moduleNumber: 2, lessonNumber: 1, fileName: 'main-concept.mp4' }),
      thumbnailUrl: '',
      duration: 210,
      hasOriginalAudio: false,
      description_ml: 'നമ്പർ ട്രെയിനിലേക്ക് മൃഗങ്ങളും പഴങ്ങളും കയറുന്നു.',
      description_en: 'Animated train counting friendly animals and stars from 1 to 5.'
    }
  ],
  'secondary-m01-l01': [
    {
      id: 'v-sec-01-01',
      title_ml: 'പിസ്സ പങ്കുവെക്കാം (ഭിന്നസംഖ്യകൾ)',
      title_en: 'Pizza Equal Sharing & Fractions',
      videoUrl: buildLessonMediaPath({ group: 'secondary', moduleNumber: 1, lessonNumber: 1, fileName: 'main-concept.mp4' }),
      thumbnailUrl: '',
      duration: 260,
      hasOriginalAudio: false,
      description_ml: '1/2, 1/4 ഭാഗങ്ങളായി തുല്യമായി മുറിക്കുന്നതിന്റെ പ്രാക്ടിക്കൽ ഡെമോ.',
      description_en: 'Practical demonstration of dividing pizza into equal halves and quarters.'
    }
  ],
  'vocational-m06-l01': [
    {
      id: 'v-voc-06-01',
      title_ml: 'പേപ്പർ ബാഗ് നിർമ്മാണം',
      title_en: 'Eco Paper Bag Step-by-Step Workshop',
      videoUrl: buildLessonMediaPath({ group: 'vocational', moduleNumber: 6, lessonNumber: 1, fileName: 'main-concept.mp4' }),
      thumbnailUrl: '',
      duration: 300,
      hasOriginalAudio: false,
      description_ml: 'പേപ്പർ മടക്കലും പശ തേക്കലും കൈപ്പിടി ഘടിപ്പിക്കലും ക്രമമായി കാണിക്കുന്നു.',
      description_en: 'Step-by-step vocational demonstration of crafting sturdy paper bags.'
    }
  ]
};

/**
 * Returns all catalog videos registered for a lesson ID.
 */
export const getVideosForLesson = (lessonId) => {
  if (!lessonId) return [];
  return VIDEO_CATALOG[lessonId] || [];
};

/**
 * Returns the primary (first) catalog video for a lesson ID, or null.
 */
export const getPrimaryVideoForLesson = (lessonId) => {
  const list = getVideosForLesson(lessonId);
  return list.length > 0 ? list[0] : null;
};

/**
 * Resolves videos for a lesson object.
 * Priority: centralized VIDEO_CATALOG[lesson.id] -> fallback to lesson.visualLearning.videoPath.
 */
export const resolveLessonVideos = (lesson) => {
  if (!lesson) return [];
  const catalogVideos = getVideosForLesson(lesson.id);
  if (catalogVideos.length > 0) {
    return catalogVideos;
  }

  const visual = lesson.visualLearning;
  if (visual?.videoPath) {
    return [
      {
        id: `legacy-${lesson.id}`,
        title_ml: visual.videoTitle || lesson.title_ml,
        title_en: visual.videoTitle || lesson.title_en,
        videoUrl: visual.videoPath,
        thumbnailUrl: '',
        duration: 0,
        hasOriginalAudio: false,
        description_ml: visual.intro_ml,
        description_en: visual.intro_en
      }
    ];
  }

  return [];
};

/**
 * Returns all registered videos across all lessons.
 */
export const getAllCatalogVideos = () => {
  return Object.entries(VIDEO_CATALOG).flatMap(([lessonId, videos]) =>
    videos.map((v) => ({ ...v, lessonId }))
  );
};

export default VIDEO_CATALOG;
