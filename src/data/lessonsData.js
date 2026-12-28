// COMPLETE LESSONS DATABASE
// Structured across all 4 phases:
// Phase 1: Visual Learning (Illustrations & Veo 3 Video)
// Phase 2: Classroom Activity (Big Screen Turn-Taking Relay)
// Phase 3: Understanding Check (Individual Picture Check with Randomization)
// Phase 4: Educational Game (15 Playable Games)

export const LESSONS_DATABASE = {
  // =========================================================================
  // CARE GROUP - MODULE 1: എനിക്കും എന്റെ പേര് അറിയാം (I Also Know My Name)
  // =========================================================================
  'care-m01': [
    {
      id: 'care-m01-l01',
      moduleId: 'care-m01',
      lessonNumber: 1,
      title_ml: 'എന്റെ പേര് ഇതാണ്!',
      title_en: 'This Is My Name!',
      narration_ml: 'ഹലോ കൂട്ടുകാരെ! എനിക്ക് ഒരു മനോഹരമായ പേരുണ്ട്. ഒല്ലി എന്നെ സ്നേഹത്തോടെ വിളിക്കുമ്പോൾ ഞാൻ സന്തോഷത്തോടെ കൈ വീശും.',
      narration_en: 'Hello friends! I have a wonderful name. When Ollie or my teacher calls my name, I smile and wave my hand happily.',
      visualLearning: {
        intro_ml: 'നമ്മുടെ പേര് വിളിക്കുമ്പോൾ തിരിച്ചറിയുന്നത് പ്രധാനപ്പെട്ട ഒരു നല്ല ശീലമാണ്.',
        intro_en: 'Responding to our own name is an important sensory and social milestone.',
        illustrations: [
          {
            id: 'v1',
            title_ml: 'പേര് വിളിക്കുമ്പോൾ നോക്കാം',
            title_en: 'Look When Called',
            emoji: '👀',
            bg: 'bg-purple-100',
            desc_ml: 'ആരെങ്കിലും പേര് വിളിക്കുമ്പോൾ അവരുടെ മുഖത്തേക്ക് നോക്കാം'
          },
          {
            id: 'v2',
            title_ml: 'സന്തോഷത്തോടെ കൈ വീശാം',
            title_en: 'Wave with a Smile',
            emoji: '👋',
            bg: 'bg-amber-100',
            desc_ml: 'ഞാൻ ഇവിടെയുണ്ട് എന്ന് കൈ വീശി കാണിക്കാം'
          },
          {
            id: 'v3',
            title_ml: 'സ്വന്തം ഫോട്ടോ കണ്ടെത്താം',
            title_en: 'Find Your Photo',
            emoji: '🖼️',
            bg: 'bg-sky-100',
            desc_ml: 'ക്ലാസ്സിലെ ചുവരിൽ നമ്മുടെ സ്വന്തം ഫോട്ടോ കാണാം'
          }
        ],
        videoPath: '/media/care-group/module-01/lesson-01/main-concept.mp4',
        videoTitle: 'Learning My Name with Ollie',
        durationText: '3 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'പേര് വിളിക്കൽ കളി (റോൾ കോൾ ഫൺ)',
        title_en: 'The Name Roll Call Game',
        teacherGuide_ml: 'ക്ലാസ്സ് റൂം ടിവിയിൽ ഓരോ കുട്ടിയുടെയും ചിത്രം അല്ലെങ്കിൽ പേര് വലിയ അക്ഷരത്തിൽ കാണിക്കുക. കുട്ടി കൈ ഉയർത്തുമ്പോൾ എല്ലാവരും കൈയടിച്ച് പ്രോത്സാഹിപ്പിക്കുക.',
        teacherGuide_en: 'Display each student name/photo on Classroom TV. When their name pops up, child raises their hand and the whole class claps.',
        prompt_ml: 'ടിവിയിൽ നിങ്ങളുടെ പേര് വരുമ്പോൾ വേഗം കൈ വീശൂ!',
        prompt_en: 'Wave your hand high when your name appears on TV!',
        rounds: [
          { name: 'ആരവ് (Aarav Krishna)', emoji: '👦' },
          { name: 'ദിയ (Diya Suresh)', emoji: '👧' },
          { name: 'അദ്വൈത് (Advaith Menon)', emoji: '🧑' },
          { name: 'ഫാത്തിമ (Fathima Nizar)', emoji: '🧕' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – നിന്റെ പേര് തിരിച്ചറിയൂ',
        title_en: 'Individual Check – Identify Your Name & Reaction',
        questions: [
          {
            id: 'q1',
            question_ml: 'ടീച്ചർ നിങ്ങളുടെ പേര് വിളിക്കുമ്പോൾ നിങ്ങൾ എന്തു ചെയ്യണം?',
            question_en: 'What should you do when teacher calls your name?',
            options: [
              { id: 'opt1', text_ml: 'കൈ ഉയർത്തുക, നോക്കുക', text_en: 'Raise hand and look', emoji: '🙋‍♀️', isCorrect: true },
              { id: 'opt2', text_ml: 'ഓടി ഒളിക്കുക', text_en: 'Run away and hide', emoji: '🙈', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'ഇതിൽ നിങ്ങളുടെ ബാഡ്ജ് ഏതാണ്?',
            question_en: 'Which one is a student ID badge?',
            options: [
              { id: 'opt1', text_ml: 'ഫോട്ടോയുള്ള ഐഡി കാർഡ്', text_en: 'ID Card with Photo', emoji: '🪪', isCorrect: true },
              { id: 'opt2', text_ml: 'മരത്തിന്റെ ഇല', text_en: 'Tree Leaf', emoji: '🍃', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'picture_match',
      gameTitle_ml: 'ചിത്രവും നിഴലും പൊരുത്തപ്പെടുത്തൽ',
      gameTitle_en: 'Picture Match'
    },
    {
      id: 'care-m01-l07',
      moduleId: 'care-m01',
      lessonNumber: 7,
      title_ml: 'പഴങ്ങൾ പരിചയപ്പെടാം',
      title_en: 'Introduction to Fruits',
      narration_ml: 'ഹലോ കൂട്ടുകാരെ! ഇന്ന് നമുക്ക് രുചികരമായ പഴങ്ങളെ പരിചയപ്പെടാം: ആപ്പിൾ, ഓറഞ്ച്, വാഴപ്പഴം, മാമ്പഴം! വീഡിയോ കണ്ട് ശ്രദ്ധയോടെ കേൾക്കൂ.',
      narration_en: 'Hello friends! Today let us meet four yummy fruits: Apple, Orange, Banana, and Mango! Watch the video and listen carefully.',
      visualLearning: {
        intro_ml: 'ആപ്പിൾ, ഓറഞ്ച്, വാഴപ്പഴം, മാമ്പഴം എന്നീ പഴങ്ങളുടെ പേരുകളും നിറങ്ങളും കണ്ടും കേട്ടും പഠിക്കാം.',
        intro_en: 'Learn to identify Apple, Orange, Banana, and Mango by sight and Malayalam name.',
        illustrations: [
          {
            id: 'f1',
            title_ml: 'ആപ്പിൾ',
            title_en: 'Apple',
            emoji: '🍎',
            bg: 'bg-rose-100',
            desc_ml: 'ഇത് ആപ്പിളാണ്.'
          },
          {
            id: 'f2',
            title_ml: 'ഓറഞ്ച്',
            title_en: 'Orange',
            emoji: '🍊',
            bg: 'bg-orange-100',
            desc_ml: 'ഇത് ഓറഞ്ചാണ്.'
          },
          {
            id: 'f3',
            title_ml: 'വാഴപ്പഴം',
            title_en: 'Banana',
            emoji: '🍌',
            bg: 'bg-yellow-100',
            desc_ml: 'ഇത് വാഴപ്പഴമാണ്.'
          },
          {
            id: 'f4',
            title_ml: 'മാമ്പഴം',
            title_en: 'Mango',
            emoji: '🥭',
            bg: 'bg-amber-100',
            desc_ml: 'ഇത് മാമ്പഴമാണ്.'
          }
        ],
        videoTitle: 'പഴങ്ങൾ പരിചയപ്പെടാം (Introduction to Fruits)'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'പഴങ്ങൾ തിരിച്ചറിയാം (ക്ലാസ്സ് റൂം ടിവി കളി)',
        title_en: 'Spot the Fruit Classroom Game',
        teacherGuide_ml: 'ക്ലാസ്സ് റൂം ടിവിയിൽ ഓരോ പഴത്തിന്റെയും ചിത്രം കാണിക്കുക. കുട്ടികൾ ഊഴമനുസരിച്ച് പേര് പറഞ്ഞ് പ്രോത്സാഹിപ്പിക്കുക.',
        teacherGuide_en: 'Display each fruit on Classroom TV. Students take turns naming each fruit in Malayalam while the class cheers.',
        prompt_ml: 'സ്ക്രീനിൽ വരുന്ന പഴത്തിന്റെ പേര് ഉറക്കെ പറയൂ!',
        prompt_en: 'Say the name of the fruit shown on TV!',
        rounds: [
          { name: 'ആപ്പിൾ (Apple) – ഇത് ആപ്പിളാണ്.', emoji: '🍎' },
          { name: 'ഓറഞ്ച് (Orange) – ഇത് ഓറഞ്ചാണ്.', emoji: '🍊' },
          { name: 'വാഴപ്പഴം (Banana) – ഇത് വാഴപ്പഴമാണ്.', emoji: '🍌' },
          { name: 'മാമ്പഴം (Mango) – ഇത് മാമ്പഴമാണ്.', emoji: '🥭' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – പഴങ്ങൾ തിരിച്ചറിയൂ',
        title_en: 'Individual Check – Identify the Fruits',
        questions: [
          {
            id: 'q1',
            question_ml: 'ഇതിൽ ആപ്പിൾ ഏതാണ്?',
            question_en: 'Which one is an Apple?',
            options: [
              { id: 'opt1', text_ml: 'ഇത് ആപ്പിളാണ്.', text_en: 'Apple', emoji: '🍎', isCorrect: true },
              { id: 'opt2', text_ml: 'ഇത് വാഴപ്പഴമാണ്.', text_en: 'Banana', emoji: '🍌', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'ഇതിൽ ഓറഞ്ച് ഏതാണ്?',
            question_en: 'Which one is an Orange?',
            options: [
              { id: 'opt1', text_ml: 'ഇത് ഓറഞ്ചാണ്.', text_en: 'Orange', emoji: '🍊', isCorrect: true },
              { id: 'opt2', text_ml: 'ഇത് മാമ്പഴമാണ്.', text_en: 'Mango', emoji: '🥭', isCorrect: false }
            ]
          },
          {
            id: 'q3',
            question_ml: 'ഇതിൽ വാഴപ്പഴം ഏതാണ്?',
            question_en: 'Which one is a Banana?',
            options: [
              { id: 'opt1', text_ml: 'ഇത് വാഴപ്പഴമാണ്.', text_en: 'Banana', emoji: '🍌', isCorrect: true },
              { id: 'opt2', text_ml: 'ഇത് ആപ്പിളാണ്.', text_en: 'Apple', emoji: '🍎', isCorrect: false }
            ]
          },
          {
            id: 'q4',
            question_ml: 'ഇതിൽ മാമ്പഴം ഏതാണ്?',
            question_en: 'Which one is a Mango?',
            options: [
              { id: 'opt1', text_ml: 'ഇത് മാമ്പഴമാണ്.', text_en: 'Mango', emoji: '🥭', isCorrect: true },
              { id: 'opt2', text_ml: 'ഇത് ഓറഞ്ചാണ്.', text_en: 'Orange', emoji: '🍊', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'fruit_basket',
      gameTitle_ml: 'പഴക്കൂട കളി',
      gameTitle_en: 'Fruit Basket'
    }
  ],

  // =========================================================================
  // CARE GROUP - MODULE 2: കിണ്ണം നിറയെ (Plate Full of Food)
  // =========================================================================
  'care-m02': [
    {
      id: 'care-m02-l01',
      moduleId: 'care-m02',
      lessonNumber: 1,
      title_ml: 'നല്ല ഭക്ഷണങ്ങൾ സ്വാദോടെ കഴിക്കാം',
      title_en: 'Eating Healthy Food with Joy',
      narration_ml: 'കിണ്ണം നിറയെ ചോറും നല്ല പച്ചക്കറികളും പഴങ്ങളും ഉണ്ട്. കൈ കഴുകി നമുക്ക് വൃത്തിയായി സന്തോഷത്തോടെ ഭക്ഷണം കഴിക്കാം.',
      narration_en: 'A plate full of wholesome rice, vegetables and colourful fruits. Wash hands clean before eating.',
      visualLearning: {
        intro_ml: 'ഭക്ഷണം കഴിക്കുന്നതിന് മുൻപ് കൈ കഴുകുന്നതും സ്വയം ഭക്ഷണം കഴിക്കുന്നതും പ്രധാനമാണ്.',
        intro_en: 'Healthy eating habits, handwashing, and self-feeding build autonomy.',
        illustrations: [
          { id: 'fd1', title_ml: 'കൈ കഴുകാം', title_en: 'Wash Hands', emoji: '🧼', bg: 'bg-sky-100', desc_ml: 'സോപ്പും വെള്ളവും ഉപയോഗിച്ച് കൈ വൃത്തിയാക്കുക' },
          { id: 'fd2', title_ml: 'കിണ്ണത്തിലെ ഭക്ഷണം', title_en: 'Plate of Food', emoji: '🍲', bg: 'bg-amber-100', desc_ml: 'ചോറ്, പരിപ്പ്, ഇലക്കറികൾ' },
          { id: 'fd3', title_ml: 'സ്പൂൺ ഉപയോഗിക്കാം', title_en: 'Use Spoon Neatly', emoji: '🥄', bg: 'bg-emerald-100', desc_ml: 'തറയിൽ വീഴാതെ സ്പൂൺ കൊണ്ട് കഴിക്കാം' }
        ],
        videoPath: '/media/care-group/module-02/lesson-01/main-concept.mp4',
        videoTitle: 'Healthy Eating with Ollie',
        durationText: '3 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'ഭക്ഷണത്തളിക ഒരുക്കൽ',
        title_en: 'Healthy Food Plate Relay',
        teacherGuide_ml: 'ടിവിയിൽ വരുന്ന ഓരോ ഭക്ഷണ സാധനവും നോക്കി ഓരോ കുട്ടിയായി ആരോഗ്യകരമായ ഭക്ഷണം തിരഞ്ഞെടുക്കുക.',
        teacherGuide_en: 'Students take turns selecting delicious healthy fruits and vegetables onto the big plate.',
        prompt_ml: 'നല്ല പഴങ്ങളും പച്ചക്കറികളും കണ്ടെത്തൂ!',
        prompt_en: 'Find healthy fruits and vegetables on TV!',
        rounds: [
          { name: 'ആരവ്: ചുവന്ന ആപ്പിൾ', emoji: '🍎' },
          { name: 'ദിയ: മഞ്ഞ പഴം', emoji: '🍌' },
          { name: 'അദ്വൈത്: കാരറ്റ്', emoji: '🥕' },
          { name: 'ഫാത്തിമ: പാൽ ഗ്ലാസ്സ്', emoji: '🥛' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – നല്ല ഭക്ഷണം',
        title_en: 'Individual Check – Healthy Food',
        questions: [
          {
            id: 'q1',
            question_ml: 'ഭക്ഷണം കഴിക്കുന്നതിന് തൊട്ടുമുൻപ് നാം എന്തു ചെയ്യണം?',
            question_en: 'What should we do right before eating food?',
            options: [
              { id: 'opt1', text_ml: 'സോപ്പുപയോഗിച്ച് കൈ കഴുകണം', text_en: 'Wash hands with soap', emoji: '🧼', isCorrect: true },
              { id: 'opt2', text_ml: 'കൈ കഴുകാതെ ഇരിക്കണം', text_en: 'Eat without washing', emoji: '❌', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'ശരീരത്തിന് ആരോഗ്യം തരുന്ന നല്ല ഭക്ഷണം ഏതാണ്?',
            question_en: 'Which food gives great strength and health to our body?',
            options: [
              { id: 'opt1', text_ml: 'ഫ്രഷ് പഴങ്ങളും പച്ചക്കറികളും', text_en: 'Fresh Fruits & Veggies', emoji: '🥗', isCorrect: true },
              { id: 'opt2', text_ml: 'ഈച്ച വന്നിരുന്ന മിഠായി', text_en: 'Dirty sweets with flies', emoji: '🪰', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'fruit_basket',
      gameTitle_ml: 'പഴക്കൂട കളി',
      gameTitle_en: 'Fruit Basket'
    }
  ],

  // =========================================================================
  // PRIMARY GROUP - MODULE 1: അക്ഷരലോകം (World of Letters)
  // =========================================================================
  'primary-m01': [
    {
      id: 'primary-m01-l01',
      moduleId: 'primary-m01',
      lessonNumber: 1,
      title_ml: 'അ ആ ഇ ഈ – അക്ഷരങ്ങൾ കൂട്ടുകൂടാം',
      title_en: 'A, AA, I, EE – Malayalam Vowels',
      narration_ml: 'മലയാളത്തിലെ ആദ്യ സ്വരാക്ഷരങ്ങളായ അ, ആ, ഇ, ഈ എന്നിവ ശബ്ദത്തോടൊപ്പം ചിത്രങ്ങളുമായി ബന്ധിപ്പിച്ച് ഒല്ലിയോടൊപ്പം പഠിക്കാം.',
      narration_en: 'Learn fundamental Malayalam letters A, Aa, E, Ee with sound, pictures and interactive phonics.',
      visualLearning: {
        intro_ml: 'അക്ഷരങ്ങൾ കാഴ്ചയിലൂടെയും ഉച്ചാരണത്തിലൂടെയും എളുപ്പം മനസ്സിലാക്കാം.',
        intro_en: 'Visual phonics and multisensory sound matching make Malayalam letters memorable.',
        illustrations: [
          { id: 'let1', title_ml: 'അ – അമ്മ', title_en: 'A for Amma (Mother)', emoji: '👩', bg: 'bg-pink-100', desc_ml: 'അമ്മ എന്ന വാക്ക് "അ" കൊണ്ട് തുടങ്ങുന്നു' },
          { id: 'let2', title_ml: 'ആ – ആന', title_en: 'Aa for Aana (Elephant)', emoji: '🐘', bg: 'bg-purple-100', desc_ml: 'ആന എന്ന വാക്ക് "ആ" കൊണ്ട് തുടങ്ങുന്നു' },
          { id: 'let3', title_ml: 'ഇ – ഇല', title_en: 'I for Ila (Leaf)', emoji: '🍃', bg: 'bg-mint-100', desc_ml: 'ഇല എന്ന വാക്ക് "ഇ" കൊണ്ട് തുടങ്ങുന്നു' },
          { id: 'let4', title_ml: 'ഈ – ഈച്ച', title_en: 'Ee for Eecha (Fly)', emoji: '🪰', bg: 'bg-yellow-100', desc_ml: 'ഈച്ച എന്ന വാക്ക് "ഈ" കൊണ്ട് തുടങ്ങുന്നു' }
        ],
        videoPath: '/media/primary/module-01/lesson-01/main-concept.mp4',
        videoTitle: 'Malayalam Letters Animated Phonics',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'letter_hunt',
        title_ml: 'അക്ഷര ബലൂൺ വേട്ട',
        title_en: 'Letter Balloon Hunt Relay',
        teacherGuide_ml: 'ടിവിയിൽ പറന്നു വരുന്ന അക്ഷരങ്ങളിൽ ടീച്ചർ പറയുന്ന അക്ഷരം കുട്ടി തൊടുക.',
        teacherGuide_en: 'Call out a letter. Child comes forward and pops the matching balloon on screen.',
        prompt_ml: 'സ്ക്രീനിലെ "അ" എന്ന അക്ഷരം തൊടൂ!',
        prompt_en: 'Tap letter "A" on the big screen!',
        rounds: [
          { name: 'ആരവ്: അ – അമ്മ', letter: 'അ', emoji: '👩' },
          { name: 'ദിയ: ആ – ആന', letter: 'ആ', emoji: '🐘' },
          { name: 'അദ്വൈത്: ഇ – ഇല', letter: 'ഇ', emoji: '🍃' },
          { name: 'ഫാത്തിമ: ഈ – ഈച്ച', letter: 'ഈ', emoji: '🪰' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – അക്ഷരങ്ങൾ',
        title_en: 'Individual Check – Letters',
        questions: [
          {
            id: 'q1',
            question_ml: '"അമ്മ" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏതാണ്?',
            question_en: 'What is the starting letter of Amma?',
            options: [
              { id: 'opt1', text_ml: 'അ', text_en: 'A', emoji: '🅰️', isCorrect: true },
              { id: 'opt2', text_ml: 'ക', text_en: 'Ka', emoji: '🔤', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: '"ആന" തുടങ്ങുന്ന അക്ഷരം ഏതാണ്?',
            question_en: 'Which letter starts Elephant (Aana)?',
            options: [
              { id: 'opt1', text_ml: 'ആ', text_en: 'Aa', emoji: '🐘', isCorrect: true },
              { id: 'opt2', text_ml: 'പ', text_en: 'Pa', emoji: '📦', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'balloon_pop',
      gameTitle_ml: 'അക്ഷര ബലൂൺ പൊട്ടിക്കൽ',
      gameTitle_en: 'Balloon Pop Game'
    }
  ],

  // =========================================================================
  // PRIMARY GROUP - MODULE 2: സംഖ്യകളും എണ്ണലും (Numbers and Counting)
  // =========================================================================
  'primary-m02': [
    {
      id: 'primary-m02-l01',
      moduleId: 'primary-m02',
      lessonNumber: 1,
      title_ml: '1 മുതൽ 5 വരെ എണ്ണാം',
      title_en: 'Counting 1 to 5 with Fun Objects',
      narration_ml: 'നമുക്ക് ഒല്ലിയോടൊപ്പം 1, 2, 3, 4, 5 എണ്ണിപ്പഠിക്കാം. ഓരോ സംഖ്യയ്ക്കും തത്തുല്യമായ വസ്തുക്കൾ തൊട്ടെണ്ണാം.',
      narration_en: 'Let us count 1, 2, 3, 4, 5 with Ollie! Touch and count friendly objects on screen.',
      visualLearning: {
        intro_ml: 'വസ്തുക്കൾ തൊട്ടെണ്ണി എണ്ണൽ ക്രമം പഠിക്കുന്നത് ഗണിത അടിത്തറ നിർമ്മിക്കുന്നു.',
        intro_en: 'One-to-one touch counting builds early concrete numeracy.',
        illustrations: [
          { id: 'n1', title_ml: '1 – ഒരു സൂര്യൻ', title_en: '1 – One Sun', emoji: '☀️', bg: 'bg-yellow-100', desc_ml: 'ആകാശത്ത് ഒരു സൂര്യൻ' },
          { id: 'n2', title_ml: '2 – രണ്ട് കണ്ണുകൾ', title_en: '2 – Two Eyes', emoji: '👀', bg: 'bg-sky-100', desc_ml: 'നമുക്ക് കാണാൻ രണ്ട് കണ്ണുകൾ' },
          { id: 'n3', title_ml: '3 – ത്രികോണത്തിന്റെ മൂന്ന് കോണുകൾ', title_en: '3 – Three Triangles', emoji: '🔺', bg: 'bg-pink-100', desc_ml: 'മൂന്ന് വശങ്ങളും മൂന്ന് മൂലകളും' },
          { id: 'n4', title_ml: '4 – മേശയുടെ നാല് കാലുകൾ', title_en: '4 – Four Legs', emoji: '🪑', bg: 'bg-purple-100', desc_ml: 'മേശയ്ക്ക് നാല് കാലുകൾ' },
          { id: 'n5', title_ml: '5 – കയ്യിലെ അഞ്ച് വിരലുകൾ', title_en: '5 – Five Fingers', emoji: '🖐️', bg: 'bg-mint-100', desc_ml: 'ഒരു കൈയിൽ അഞ്ച് വിരലുകൾ' }
        ],
        videoPath: '/media/primary/module-02/lesson-01/main-concept.mp4',
        videoTitle: 'Number Train Counting Relay',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'number_train',
        title_ml: 'നമ്പർ ട്രെയിൻ അഡ്വഞ്ചർ',
        title_en: 'Number Train Sequence',
        teacherGuide_ml: 'കുട്ടികൾ ഓരോരുത്തരായി വന്ന് 1, 2, 3, 4, 5 ക്രമത്തിൽ ട്രെയിൻ ബോഗികൾ കൂട്ടിച്ചേർക്കുക.',
        teacherGuide_en: 'Children place carriages in the correct 1, 2, 3, 4, 5 order on the Classroom TV train.',
        prompt_ml: 'അടുത്ത ബോഗി ചേർക്കൂ!',
        prompt_en: 'Attach the next train carriage!',
        rounds: [
          { name: 'ആരവ്: ബോഗി 1', number: 1, emoji: '1️⃣' },
          { name: 'ദിയ: ബോഗി 2', number: 2, emoji: '2️⃣' },
          { name: 'അദ്വൈത്: ബോഗി 3', number: 3, emoji: '3️⃣' },
          { name: 'ഫാത്തിമ: ബോഗി 4 & 5', number: 4, emoji: '4️⃣' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – എണ്ണൽ',
        title_en: 'Individual Check – Counting',
        questions: [
          {
            id: 'q1',
            question_ml: 'നമ്മുടെ ഒരു കൈയിൽ എത്ര വിരലുകൾ ഉണ്ട്?',
            question_en: 'How many fingers are on one hand?',
            options: [
              { id: 'opt1', text_ml: '5 വിരലുകൾ', text_en: '5 Fingers', emoji: '🖐️', isCorrect: true },
              { id: 'opt2', text_ml: '2 വിരലുകൾ', text_en: '2 Fingers', emoji: '✌️', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'ഇതിൽ 3 നക്ഷത്രങ്ങൾ ഉള്ള കാർഡ് ഏതാണ്?',
            question_en: 'Which card shows exactly 3 gold stars?',
            options: [
              { id: 'opt1', text_ml: '⭐⭐⭐ (മൂന്ന്)', text_en: '⭐⭐⭐ (Three)', emoji: '⭐', isCorrect: true },
              { id: 'opt2', text_ml: '⭐ (ഒന്ന്)', text_en: '⭐ (One)', emoji: '⭐', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'number_train',
      gameTitle_ml: 'നമ്പർ ട്രെയിൻ കളി',
      gameTitle_en: 'Number Train Game'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 1: അടിസ്ഥാന ഗണിതം – ഭിന്നസംഖ്യകൾ (Fractions)
  // =========================================================================
  'secondary-m01': [
    {
      id: 'secondary-m01-l01',
      moduleId: 'secondary-m01',
      lessonNumber: 1,
      title_ml: 'തുല്യമായി പങ്കിടാം – പകുതിയും (1/2) കാലും (1/4)',
      title_en: 'Equal Sharing – Halves (1/2) & Quarters (1/4)',
      narration_ml: 'ഒരു മുഴുവൻ പിസ്സ രണ്ടുപേർക്ക് തുല്യമായി നൽകിയാൽ ഓരോരുത്തർക്കും കിട്ടുന്നത് പകുതി അഥവാ 1/2 ആണ്. നാലുപേർക്ക് നൽകിയാൽ 1/4.',
      narration_en: 'When a full pizza is shared equally between 2 friends, each gets half (1/2). When shared among 4 friends, each gets a quarter (1/4).',
      visualLearning: {
        intro_ml: 'ഭിന്നസംഖ്യകൾ എന്നാൽ ഒരു വസ്തുവിനെ തുല്യ ഭാഗങ്ങളായി പങ്കിടുന്ന രസകരമായ കണക്കാണ്.',
        intro_en: 'Fractions are about fair and equal sharing in everyday life with food and shapes.',
        illustrations: [
          { id: 'fr1', title_ml: 'മുഴുവൻ പിസ്സ (1)', title_en: 'Whole Pizza (1)', emoji: '🍕', bg: 'bg-yellow-100', desc_ml: 'മുറിക്കാത്ത ഒരു മുഴുവൻ പിസ്സ' },
          { id: 'fr2', title_ml: 'പകുതി (1/2)', title_en: 'One Half (1/2)', emoji: '🌓', bg: 'bg-purple-100', desc_ml: 'രണ്ട് തുല്യ കഷണങ്ങളിൽ ഒന്ന്' },
          { id: 'fr3', title_ml: 'കാൽ ഭാഗം (1/4)', title_en: 'One Quarter (1/4)', emoji: '🍕', bg: 'bg-sky-100', desc_ml: 'നാല് തുല്യ കഷണങ്ങളിൽ ഒന്ന്' }
        ],
        videoPath: '/media/secondary/module-01/lesson-01/main-concept.mp4',
        videoTitle: 'Fraction Pizza Kitchen with Ollie',
        durationText: '5 mins'
      },
      classroomActivity: {
        type: 'equal_sharing',
        title_ml: 'പിസ്സ പങ്കുവെക്കൽ ക്ലാസ്സ്റൂം ചലഞ്ച്',
        title_en: 'Pizza Sharing Classroom Challenge',
        teacherGuide_ml: 'ക്ലാസ്സ് റൂം ടിവിയിൽ വലിയ പിസ്സ സ്ലൈസ് കാണിക്കുക. കുട്ടികൾ ഓരോരുത്തരായി വന്ന് 2 തുല്യ കഷണങ്ങളാക്കാൻ ടാപ്പ് ചെയ്യുക.',
        teacherGuide_en: 'Interactive pizza on Classroom TV. Students tap slices to distribute half and quarter portions fairly.',
        prompt_ml: 'ഈ പിസ്സയെ രണ്ട് കൂട്ടുകാർക്കായി പകുതിയായി (1/2) മുറിക്കൂ!',
        prompt_en: 'Divide this pizza into two equal halves (1/2)!',
        rounds: [
          { name: 'ആരവ്: പിസ്സ 1/2 പകുതി', emoji: '🍕' },
          { name: 'ദിയ: ആപ്പിൾ 1/2 പകുതി', emoji: '🍎' },
          { name: 'അദ്വൈത്: ദോശ 1/4 കാൽ ഭാഗം', emoji: '🥞' },
          { name: 'ഫാത്തിമ: കേക്ക് 1/4 കാൽ ഭാഗം', emoji: '🍰' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – ഭിന്നസംഖ്യകൾ',
        title_en: 'Individual Check – Fractions',
        questions: [
          {
            id: 'q1',
            question_ml: 'ഒരു ആപ്പിൾ തുല്യമായി രണ്ട് കഷണമാക്കിയാൽ ഒരു കഷണത്തെ എന്തു വിളിക്കും?',
            question_en: 'If an apple is cut into 2 equal parts, what is one part called?',
            options: [
              { id: 'opt1', text_ml: 'പകുതി (1/2)', text_en: 'Half (1/2)', emoji: '🌓', isCorrect: true },
              { id: 'opt2', text_ml: 'മുഴുവൻ (1)', text_en: 'Whole (1)', emoji: '🌕', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'നാല് തുല്യ കഷണങ്ങളിൽ ഒന്ന് ഏതാണ്?',
            question_en: 'Which fraction represents one out of four equal slices?',
            options: [
              { id: 'opt1', text_ml: 'കാൽ ഭാഗം (1/4)', text_en: 'Quarter (1/4)', emoji: '🍕', isCorrect: true },
              { id: 'opt2', text_ml: 'പകുതി (1/2)', text_en: 'Half (1/2)', emoji: '🌓', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'fraction_pizza',
      gameTitle_ml: 'ഫ്രാക്ഷൻ പിസ്സ മേക്കർ',
      gameTitle_en: 'Fraction Pizza Chef'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 2: വ്യക്തിശുചിത്വം (Personal Hygiene)
  // =========================================================================
  'secondary-m02': [
    {
      id: 'secondary-m02-l01',
      moduleId: 'secondary-m02',
      lessonNumber: 1,
      title_ml: 'ദിവസേനയുള്ള വ്യക്തിശുചിത്വ ദിനചര്യ',
      title_en: 'Daily Personal Hygiene Routine Steps',
      narration_ml: 'പ്രഭാതത്തിൽ എഴുന്നേറ്റ് പല്ലുതേപ്പ്, കുളി, നഖം വെട്ടൽ, വൃത്തിയുള്ള വസ്ത്രം ധരിക്കൽ എന്നിവ നമ്മുടെ ശരീരത്തിന് ആരോഗ്യവും ഉന്മേഷവും നൽകുന്നു.',
      narration_en: 'Brushing teeth morning and night, taking a daily bath, trimming nails, and wearing fresh clothes keep our body strong and energetic.',
      visualLearning: {
        intro_ml: 'വ്യക്തിശുചിത്വം രോഗങ്ങളെ അകറ്റി നിർത്താനും സമൂഹത്തിൽ ആത്മവിശ്വാസത്തോടെ ഇടപഴകാനും സഹായിക്കുന്നു.',
        intro_en: 'Daily hygiene routines build independence, social comfort and illness prevention.',
        illustrations: [
          { id: 'hy1', title_ml: 'പല്ലുതേപ്പ് (Brushing)', title_en: 'Brush Teeth Twice', emoji: '🪥', bg: 'bg-sky-100', desc_ml: 'രാവിലെയും കിടക്കുന്നതിന് മുൻപും പല്ലുതേക്കുക' },
          { id: 'hy2', title_ml: 'കുളി (Bath)', title_en: 'Daily Bath with Soap', emoji: '🚿', bg: 'bg-mint-100', desc_ml: 'സോപ്പുപയോഗിച്ച് ദിവസവും കുളിക്കുക' },
          { id: 'hy3', title_ml: 'നഖം വെട്ടൽ (Nails)', title_en: 'Nail Trimming', emoji: '✂️', bg: 'bg-purple-100', desc_ml: 'നഖം വളർന്ന് അഴുക്കാകാതെ വെട്ടി സൂക്ഷിക്കുക' },
          { id: 'hy4', title_ml: 'വൃത്തിയുള്ള വസ്ത്രം', title_en: 'Clean Clothes', emoji: '👕', bg: 'bg-amber-100', desc_ml: 'അലക്കി ഉണങ്ങിയ വസ്ത്രം ധരിക്കുക' }
        ],
        videoPath: '/media/secondary/module-02/lesson-01/main-concept.mp4',
        videoTitle: 'Personal Hygiene Steps with Ollie',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'step_sequencing',
        title_ml: 'ശുചിത്വ ദിനചര്യ ക്രമം കണ്ടെത്താം',
        title_en: 'Hygiene Routine Step Relay',
        teacherGuide_ml: 'ക്ലാസ്സ് റൂം ടിവിയിൽ രാവിലെ ചെയ്യുന്ന ശുചിത്വ ഘട്ടങ്ങൾ കുട്ടികൾ ഊഴമനുസരിച്ച് ശരിയായ ക്രമത്തിൽ അടുക്കുക.',
        teacherGuide_en: 'Children take turns sequencing daily morning hygiene habits from awakening to dressing.',
        prompt_ml: 'രാവിലെ ആദ്യം ചെയ്യേണ്ട ശരിയായ പ്രവർത്തനം ഏതാണ്?',
        prompt_en: 'Which is the first morning hygiene step?',
        rounds: [
          { name: 'ആരവ്: 1. പല്ലുതേക്കുക', emoji: '🪥' },
          { name: 'ദിയ: 2. സോപ്പുപയോഗിച്ച് കുളിക്കുക', emoji: '🚿' },
          { name: 'അദ്വൈത്: 3. വൃത്തിയുള്ള വസ്ത്രം ധരിക്കുക', emoji: '👕' },
          { name: 'ഫാത്തിമ: 4. തലമുടി ചീകി ഒതുക്കുക', emoji: '🪮' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – വ്യക്തിശുചിത്വം',
        title_en: 'Individual Check – Personal Hygiene',
        questions: [
          {
            id: 'q1',
            question_ml: 'ഒരു ദിവസം എത്ര തവണ പല്ലുതേക്കണം?',
            question_en: 'How many times a day should we brush our teeth?',
            options: [
              { id: 'opt1', text_ml: 'രണ്ടു തവണ (രാവിലെയും രാത്രിയും)', text_en: 'Twice daily (Morning & Night)', emoji: '🪥', isCorrect: true },
              { id: 'opt2', text_ml: 'ഒരിക്കലും തേക്കേണ്ടതില്ല', text_en: 'Never brush', emoji: '❌', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'നഖങ്ങൾ വളർന്ന് കറുത്ത അഴുക്കുണ്ടാകുമ്പോൾ എന്തു ചെയ്യണം?',
            question_en: 'What should we do when nails grow long and collect dirt?',
            options: [
              { id: 'opt1', text_ml: 'നഖം വെട്ടി വൃത്തിയാക്കണം', text_en: 'Trim and clean with nail clipper', emoji: '✂️', isCorrect: true },
              { id: 'opt2', text_ml: 'പല്ലുകൊണ്ട് കടിച്ചു പറിക്കണം', text_en: 'Bite nails with teeth', emoji: '😬', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'hygiene_routine',
      gameTitle_ml: 'ശുചിത്വ ദിനചര്യ ക്രമം കളി',
      gameTitle_en: 'Hygiene Routine Game'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 3: രോഗപ്രതിരോധവും സുരക്ഷയും (Disease Prevention & Safety)
  // Restores all 3 lessons explicitly requested!
  // =========================================================================
  'secondary-m03': [
    {
      id: 'secondary-m03-l01',
      moduleId: 'secondary-m03',
      lessonNumber: 1,
      title_ml: 'അണുക്കളെ തുരത്താം – മാസ്കും കൈകഴുകലും',
      title_en: 'Defeating Germs – Masks and Proper Handwash',
      narration_ml: 'തുമ്മുമ്പോഴും ചുമയ്ക്കുമ്പോഴും തൂവാലയോ കൈമുട്ടോ ഉപയോഗിച്ച് മറയ്ക്കണം. സോപ്പുപയോഗിച്ച് 20 സെക്കൻഡ് കൈ കഴുകിയാൽ അണുക്കൾ പമ്പകടക്കും!',
      narration_en: 'Cover coughs and sneezes with an elbow or handkerchief. Washing hands with soap for 20 seconds washes away invisible germs!',
      visualLearning: {
        intro_ml: 'കണ്ണുകൊണ്ട് കാണാനാവാത്ത അണുക്കൾ രോഗങ്ങൾ ഉണ്ടാക്കാം. ശരിയായ മുൻകരുതലുകൾ കൊണ്ട് നമുക്ക് അവയെ ചെറുക്കാം.',
        intro_en: 'Microscopic germs spread sickness. Safe everyday hygiene habits keep everyone protected.',
        illustrations: [
          { id: 'gm1', title_ml: 'കൈമുട്ട് വെച്ച് തുമ്മുക', title_en: 'Elbow Cough', emoji: '🤧', bg: 'bg-amber-100', desc_ml: 'വായുമലേക്ക് അണുക്കൾ പടരാതിരിക്കാൻ മറയ്ക്കുക' },
          { id: 'gm2', title_ml: '20 സെക്കൻഡ് കൈകഴുകൽ', title_en: '20 Second Soap Wash', emoji: '🧼', bg: 'bg-sky-100', desc_ml: 'കൈപ്പത്തി, വിരലുകൾക്കിട, നഖങ്ങൾ എന്നിവ തേച്ചു കഴുകുക' },
          { id: 'gm3', title_ml: 'മാസ്ക് ശരിയായി ധരിക്കൽ', title_en: 'Proper Mask Wear', emoji: '😷', bg: 'bg-mint-100', desc_ml: 'മൂക്കും വായയും മറച്ച് മാസ്ക് ധരിക്കുക' }
        ],
        videoPath: '/media/secondary/module-03/lesson-01/main-concept.mp4',
        videoTitle: 'Defeating Germs and Safe Habits',
        durationText: '5 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'സുരക്ഷിതമോ അപകടമോ? ക്ലാസ്സ്റൂം ടിവി ചലഞ്ച്',
        title_en: 'Safe or Unsafe Classroom Challenge',
        teacherGuide_ml: 'സ്ക്രീനിൽ വരുന്ന ശീലങ്ങൾ സുരക്ഷിതമാണോ (പച്ച) അപകടകരമാണോ (ചുവപ്പ്) എന്ന് ഓരോ കുട്ടിയായി വന്ന് പറയുക.',
        teacherGuide_en: 'Students come up in turn and press Green (Safe) or Red (Unsafe) for each scenario on TV.',
        prompt_ml: 'തുമ്മുമ്പോൾ വായ മൂടുന്നത് സുരക്ഷിതമാണോ?',
        prompt_en: 'Is covering your mouth when sneezing safe?',
        rounds: [
          { name: 'ആരവ്: തുമ്മുമ്പോൾ തൂവാല ഉപയോഗിക്കൽ', emoji: '🤧' },
          { name: 'ദിയ: കഴുകാത്ത കൈ കൊണ്ട് കണ്ണ് തിരുമ്മൽ', emoji: '👀' },
          { name: 'അദ്വൈത്: സോപ്പുപയോഗിച്ച് കൈകഴുകൽ', emoji: '🧼' },
          { name: 'ഫാത്തിമ: തിരക്കുള്ള സ്ഥലത്ത് മാസ്ക് ധരിക്കൽ', emoji: '😷' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – രോഗപ്രതിരോധം',
        title_en: 'Individual Check – Germ Prevention',
        questions: [
          {
            id: 'q1',
            question_ml: 'തുമ്മൽ വരുമ്പോൾ നാം എന്തു ചെയ്യണം?',
            question_en: 'What should you do when you feel a sneeze coming?',
            options: [
              { id: 'opt1', text_ml: 'തൂവാലയോ കൈമുട്ടോ വെച്ച് വായ മൂടുക', text_en: 'Cover mouth with tissue or elbow', emoji: '🤧', isCorrect: true },
              { id: 'opt2', text_ml: 'കൂട്ടുകാരന്റെ മുഖത്തേക്ക് തുമ്മുക', text_en: 'Sneeze towards friends', emoji: '❌', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'കൈകളിൽ പറ്റിപ്പിടിച്ച അണുക്കളെ നശിപ്പിക്കാൻ ഏറ്റവും മികച്ച വഴി ഏതാണ്?',
            question_en: 'What is the best way to destroy germs on hands?',
            options: [
              { id: 'opt1', text_ml: 'സോപ്പും വെള്ളവും കൊണ്ട് 20 സെക്കൻഡ് കഴുകുക', text_en: 'Wash 20s with soap and water', emoji: '🧼', isCorrect: true },
              { id: 'opt2', text_ml: 'വസ്ത്രത്തിൽ തുടച്ച് ഇരിക്കുക', text_en: 'Just wipe on pants', emoji: '👖', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'safe_unsafe',
      gameTitle_ml: 'സുരക്ഷിതമോ അപകടമോ കളി',
      gameTitle_en: 'Safe or Unsafe Game'
    },
    {
      id: 'secondary-m03-l02',
      moduleId: 'secondary-m03',
      lessonNumber: 2,
      title_ml: 'ശുദ്ധജലവും ആരോഗ്യകരമായ പാനീയങ്ങളും',
      title_en: 'Pure Boiled Water & Healthy Hydration',
      narration_ml: 'തിളപ്പിച്ചാറിയ ശുദ്ധജലം ധാരാളം കുടിക്കണം. വഴിയിലെ തുറന്ന പാനീയങ്ങളും അഴുക്കുവെള്ളവും ഒഴിവാക്കി ആരോഗ്യം സംരക്ഷിക്കാം.',
      narration_en: 'Drink plenty of boiled, cooled drinking water daily. Avoid uncovered contaminated drinks from roadsides.',
      visualLearning: {
        intro_ml: 'ശുദ്ധജലം രോഗങ്ങളെ ചെറുക്കാനും ശരീരത്തിലെ വിഷാംശങ്ങളെ പുറന്തള്ളാനും സഹായിക്കുന്നു.',
        intro_en: 'Pure water maintains healthy kidney function and prevents waterborne infections.',
        illustrations: [
          { id: 'wt1', title_ml: 'തിളപ്പിച്ച വെള്ളം', title_en: 'Boiled Water', emoji: '🫖', bg: 'bg-sky-100', desc_ml: 'തിളപ്പിച്ച് അണുവിമുക്തമാക്കിയ വെള്ളം കുടിക്കുക' },
          { id: 'wt2', title_ml: 'സ്വന്തം വാട്ടർ ബോട്ടിൽ', title_en: 'Personal Water Bottle', emoji: '🍶', bg: 'bg-mint-100', desc_ml: 'സ്കൂളിൽ സ്വന്തം കുപ്പിയിൽ വെള്ളം കരുതുക' },
          { id: 'wt3', title_ml: 'കരിക്കിൻ വെള്ളം', title_en: 'Tender Coconut Water', emoji: '🥥', bg: 'bg-amber-100', desc_ml: 'സ്വാഭാവികമായ നല്ല അമൃതം' }
        ],
        videoPath: '/media/secondary/module-03/lesson-02/main-concept.mp4',
        videoTitle: 'Healthy Hydration and Pure Water',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'നല്ല പാനീയങ്ങൾ തിരഞ്ഞെടുക്കാം',
        title_en: 'Healthy Drinks Relay',
        teacherGuide_ml: 'ടിവിയിൽ വരുന്ന പാനീയങ്ങളിൽ നല്ലവ മാത്രം കുട്ടികൾ തിരഞ്ഞെടുക്കുക.',
        teacherGuide_en: 'Students identify and pick safe healthy hydration choices on screen.',
        prompt_ml: 'ശരീരത്തിന് നല്ല പാനീയം ഏതാണ്?',
        prompt_en: 'Pick the healthy drink on screen!',
        rounds: [
          { name: 'ആരവ്: തിളപ്പിച്ചാറിയ വെള്ളം', emoji: '💧' },
          { name: 'ദിയ: ഇളനീർ (കരിക്കിൻ വെള്ളം)', emoji: '🥥' },
          { name: 'അദ്വൈത്: ഫ്രഷ് മോരുംവെള്ളം', emoji: '🥛' },
          { name: 'ഫാത്തിമ: നാരങ്ങാവെള്ളം (ഉപ്പിട്ടത്)', emoji: '🍋' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – ശുദ്ധജലം',
        title_en: 'Individual Check – Drinking Water',
        questions: [
          {
            id: 'q1',
            question_ml: 'ദാഹിക്കുമ്പോൾ കുടിക്കാൻ ഏറ്റവും നല്ലത് ഏതാണ്?',
            question_en: 'What is the healthiest choice when you are thirsty?',
            options: [
              { id: 'opt1', text_ml: 'തിളപ്പിച്ചാറിയ ശുദ്ധജലം', text_en: 'Boiled drinking water', emoji: '💧', isCorrect: true },
              { id: 'opt2', text_ml: 'നിറം ചേർത്ത അഴുക്ക് സോഡ', text_en: 'Artificial street soda', emoji: '🥤', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'healthy_food_sort',
      gameTitle_ml: 'നല്ല ഭക്ഷണങ്ങൾ തരംതിരിക്കാം കളി',
      gameTitle_en: 'Healthy Drinks & Food Sort'
    },
    {
      id: 'secondary-m03-l03',
      moduleId: 'secondary-m03',
      lessonNumber: 3,
      title_ml: 'പ്രഥമശുശ്രൂഷാ കിറ്റ് (ഫസ്റ്റ് എയ്ഡ് അവബോധം)',
      title_en: 'First Aid Kit & Emergency Help',
      narration_ml: 'ചെറിയ മുറിവുകളുണ്ടായാൽ പരിഭ്രാന്തരാകാതെ മുതിർന്നവരെ അറിയിക്കാം. ഡെറ്റോൾ, ബാൻഡേജ്, കോട്ടൺ എന്നിവ അടങ്ങിയ പ്രഥമശുശ്രൂഷാ കിറ്റ് ഉപയോഗിക്കാൻ പഠിക്കാം.',
      narration_en: 'When small scrapes happen, stay calm and call an adult. Learn basic first aid kit items: antiseptic, bandage, and cotton.',
      visualLearning: {
        intro_ml: 'അപകടങ്ങൾ ഉണ്ടാകുമ്പോൾ ശാന്തരായി മുതിർന്നവരെ അറിയിക്കാനും പ്രാഥമിക പരിചരണം നൽകാനും പഠിക്കുക.',
        intro_en: 'Knowing basic first aid promotes safety and prompt response during minor scrapes.',
        illustrations: [
          { id: 'fa1', title_ml: 'പ്രഥമശുശ്രൂഷാ പെട്ടി', title_en: 'First Aid Box', emoji: '🩹', bg: 'bg-rose-100', desc_ml: 'ചുവന്ന ചിഹ്നമുള്ള സുരക്ഷാ ബോക്സ്' },
          { id: 'fa2', title_ml: 'മുറിവ് വൃത്തിയാക്കൽ', title_en: 'Wash Scrape', emoji: '💧', bg: 'bg-sky-100', desc_ml: 'ശുദ്ധജലം കൊണ്ട് മുറിവ് കഴുകുക' },
          { id: 'fa3', title_ml: 'ബാൻഡേജ് ഒട്ടിക്കൽ', title_en: 'Apply Bandage', emoji: '🩹', bg: 'bg-amber-100', desc_ml: 'അണുക്കൾ കയറാതിരിക്കാൻ ബാൻഡേജ് ഒട്ടിക്കുക' }
        ],
        videoPath: '/media/secondary/module-03/lesson-03/main-concept.mp4',
        videoTitle: 'First Aid Kit Basics with Ollie',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'ഫസ്റ്റ് എയ്ഡ് ടൂളുകൾ കണ്ടെത്താം',
        title_en: 'First Aid Tool Matching Challenge',
        teacherGuide_ml: 'സ്ക്രീനിൽ വരുന്ന മെഡിക്കൽ ടൂളുകൾ എന്താണെന്ന് ഓരോ കുട്ടിയായി വന്ന് തിരിച്ചറിയുക.',
        teacherGuide_en: 'Students identify essential first-aid tools on Classroom TV.',
        prompt_ml: 'മുറിവിൽ ഒട്ടിക്കുന്ന ബാൻഡേജ് കണ്ടെത്തൂ!',
        prompt_en: 'Find the medical plaster on screen!',
        rounds: [
          { name: 'ആരവ്: ബാൻഡേജ് പ്ലാസ്റ്റർ', emoji: '🩹' },
          { name: 'ദിയ: പരുത്തി (കോട്ടൺ)', emoji: '☁️' },
          { name: 'അദ്വൈത്: ആന്റിസെപ്റ്റിക് ലോഷൻ', emoji: '🧴' },
          { name: 'ഫാത്തിമ: തെർമോമീറ്റർ (പനി അളക്കാൻ)', emoji: '🌡️' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – പ്രഥമശുശ്രൂഷ',
        title_en: 'Individual Check – First Aid',
        questions: [
          {
            id: 'q1',
            question_ml: 'കളിക്കുമ്പോൾ താഴെ വീണ് ചെറിയ മുറിവുണ്ടായാൽ ആദ്യം എന്തു ചെയ്യണം?',
            question_en: 'What should you do first if you get a minor cut while playing?',
            options: [
              { id: 'opt1', text_ml: 'ടീച്ചറോടോ അമ്മയോടോ പറയണം', text_en: 'Tell teacher or mother calmly', emoji: '🙋', isCorrect: true },
              { id: 'opt2', text_ml: 'കരഞ്ഞ് ഓടി ഒളിക്കണം', text_en: 'Cry and hide away', emoji: '😭', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'smart_workshop',
      gameTitle_ml: 'ഫസ്റ്റ് എയ്ഡ് വർക്ക്‌ഷോപ്പ്',
      gameTitle_en: 'First Aid Care Game'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 4: പോഷകാഹാരം (Nutritious Food)
  // =========================================================================
  'secondary-m04': [
    {
      id: 'secondary-m04-l01',
      moduleId: 'secondary-m04',
      lessonNumber: 1,
      title_ml: 'സമീകൃതാഹാരവും ആരോഗ്യവും',
      title_en: 'Balanced Diet and Daily Nutrition',
      narration_ml: 'ധാന്യങ്ങൾ, പയറുവർഗ്ഗങ്ങൾ, ഇലക്കറികൾ, പാൽ, മുട്ട എന്നിവ അടങ്ങിയ സമീകൃതാഹാരം ബുദ്ധിക്കും വളർച്ചയ്ക്കും ആവശ്യമാണ്.',
      narration_en: 'A balanced diet with grains, lentils, green leafy veggies, milk and eggs nourishes our brain and body.',
      visualLearning: {
        intro_ml: 'ഓരോ ദിവസവും വ്യത്യസ്ത വർണ്ണങ്ങളിലുള്ള പോഷകസമൃദ്ധമായ ഭക്ഷണങ്ങൾ കഴിക്കാൻ ശീലിക്കാം.',
        intro_en: 'Eating a rainbow of nutritious wholesome foods promotes focus and physical endurance.',
        illustrations: [
          { id: 'nt1', title_ml: 'ഇലക്കറികൾ (Greens)', title_en: 'Spinach & Greens', emoji: '🥬', bg: 'bg-emerald-100', desc_ml: 'കണ്ണിനും രക്തത്തിനും ഗുണകരം' },
          { id: 'nt2', title_ml: 'പയറുവർഗ്ഗങ്ങൾ (Protein)', title_en: 'Lentils & Beans', emoji: '🫘', bg: 'bg-amber-100', desc_ml: 'ശരീരവളർച്ചയ്ക്കും മസിലിനും കരുത്ത്' },
          { id: 'nt3', title_ml: 'പഴങ്ങൾ (Vitamins)', title_en: 'Fresh Seasonal Fruits', emoji: '🍊', bg: 'bg-yellow-100', desc_ml: 'രോഗപ്രതിരോധശേഷി വർദ്ധിപ്പിക്കുന്നു' }
        ],
        videoPath: '/media/secondary/module-04/lesson-01/main-concept.mp4',
        videoTitle: 'Balanced Nutrition with Ollie',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'പോഷക തളിക തയ്യാറാക്കൽ',
        title_en: 'Balanced Plate Relay',
        teacherGuide_ml: 'ടിവിയിൽ വരുന്ന ഭക്ഷണങ്ങളിൽ പോഷകസമൃദ്ധമായവ ഓരോ കുട്ടിയായി തിരഞ്ഞെടുക്കുക.',
        teacherGuide_en: 'Students take turns selecting wholesome items to complete a balanced meal on TV.',
        prompt_ml: 'ശരീരത്തിന് നല്ല കരുത്തുതരുന്ന ഭക്ഷണം തിരഞ്ഞെടുക്കൂ!',
        prompt_en: 'Pick nutritious energy-rich food!',
        rounds: [
          { name: 'ആരവ്: ചീരക്കറി (ഇലക്കറി)', emoji: '🥬' },
          { name: 'ദിയ: പുഴുങ്ങിയ മുട്ട', emoji: '🥚' },
          { name: 'അദ്വൈത്: ചെറുപയർ പരിപ്പ്', emoji: '🫘' },
          { name: 'ഫാത്തിമ: തൈര്', emoji: '🥛' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – പോഷകാഹാരം',
        title_en: 'Individual Check – Nutrition',
        questions: [
          {
            id: 'q1',
            question_ml: 'ശരീരത്തിന് ഏറ്റവും കൂടുതൽ ഊർജ്ജവും പ്രതിരോധശേഷിയും തരുന്നത് ഏതാണ്?',
            question_en: 'Which food provides lasting energy and immunity?',
            options: [
              { id: 'opt1', text_ml: 'പച്ചക്കറികളും പയറുവർഗ്ഗങ്ങളും', text_en: 'Vegetables & Lentils', emoji: '🥗', isCorrect: true },
              { id: 'opt2', text_ml: 'എണ്ണയിൽ വറുത്ത ജങ്ക് ഫുഡ്', text_en: 'Greasy fried junk food', emoji: '🍟', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'healthy_food_sort',
      gameTitle_ml: 'നല്ല ഭക്ഷണങ്ങൾ തരംതിരിക്കാം',
      gameTitle_en: 'Healthy Food Sort'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 5: സാമൂഹിക ഇടപെടലും ഭക്ഷണ മര്യാദകളും (Social & Dining Etiquette)
  // =========================================================================
  'secondary-m05': [
    {
      id: 'secondary-m05-l01',
      moduleId: 'secondary-m05',
      lessonNumber: 1,
      title_ml: 'ഭക്ഷണമേശയിലെ നല്ല മര്യാദകൾ',
      title_en: 'Good Dining Etiquette & Table Manners',
      narration_ml: 'ഭക്ഷണം കഴിക്കുമ്പോൾ സംസാരിക്കാതെ പതുക്കെ ചവച്ചു കഴിക്കുക. "പ്ലീസ്", "താങ്ക് യു" പറയുക, ഭക്ഷണം പാഴാക്കാതിരിക്കുക.',
      narration_en: 'Chew food gently with mouth closed, say Please and Thank You, and never waste food on your plate.',
      visualLearning: {
        intro_ml: 'മറ്റുള്ളവരോടൊപ്പം ഇരുന്ന് മാന്യമായി ഭക്ഷണം കഴിക്കുന്നത് പ്രധാനപ്പെട്ട ഒരു സാമൂഹിക നൈപുണ്യമാണ്.',
        intro_en: 'Dining etiquette fosters positive peer relationships and social confidence.',
        illustrations: [
          { id: 'et1', title_ml: 'വായടച്ച് ചവയ്ക്കുക', title_en: 'Chew Politely', emoji: '🍽️', bg: 'bg-purple-100', desc_ml: 'ശബ്ദമുണ്ടാക്കാതെ മര്യാദയോടെ ചവയ്ക്കുക' },
          { id: 'et2', title_ml: 'ഭക്ഷണം പാഴാക്കരുത്', title_en: 'Zero Waste', emoji: '✨', bg: 'bg-mint-100', desc_ml: 'ആവശ്യത്തിന് മാത്രം വിളമ്പി കഴിക്കുക' },
          { id: 'et3', title_ml: 'കൈ കഴുകി നന്ദി പറയുക', title_en: 'Clean Up & Thank', emoji: '🙏', bg: 'bg-amber-100', desc_ml: 'ഭക്ഷണം നൽകിയവർക്ക് നന്ദി പറയുക' }
        ],
        videoPath: '/media/secondary/module-05/lesson-01/main-concept.mp4',
        videoTitle: 'Dining Manners and Courtesies',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'ഭക്ഷണ മര്യാദ റോൾ പ്ലേ',
        title_en: 'Table Manners Role Play',
        teacherGuide_ml: 'ഓരോ കുട്ടിയും ഊഴമനുസരിച്ച് ശരിയായ ഭക്ഷണ മര്യാദ സ്ക്രീനിൽ തിരഞ്ഞെടുക്കുക.',
        teacherGuide_en: 'Students role-play and tap respectful dining habits on Classroom TV.',
        prompt_ml: 'നല്ലൊരു ഡൈനിംഗ് മര്യാദ ഏതാണ്?',
        prompt_en: 'Which is a polite dining habit?',
        rounds: [
          { name: 'ആരവ്: കൈ കഴുകി ഇരിക്കുക', emoji: '🧼' },
          { name: 'ദിയ: വായ് മൂടി ചവയ്ക്കുക', emoji: '🍽️' },
          { name: 'അദ്വൈത്: ഭക്ഷണം തറയിലിടാതിരിക്കുക', emoji: '🍲' },
          { name: 'ഫാത്തിമ: ഭക്ഷണം തീർത്ത് പ്ലേറ്റ് കഴുകിവെക്കുക', emoji: '✨' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – ഭക്ഷണ മര്യാദകൾ',
        title_en: 'Individual Check – Table Manners',
        questions: [
          {
            id: 'q1',
            question_ml: 'ഭക്ഷണം കഴിക്കുമ്പോൾ വായ തുറന്ന് വലിയ ശബ്ദത്തിൽ ചവയ്ക്കുന്നത് ശരിയാണോ?',
            question_en: 'Is chewing loudly with mouth open good manners?',
            options: [
              { id: 'opt1', text_ml: 'അല്ല, വായടച്ച് ശബ്ദമില്ലാതെ ചവയ്ക്കണം', text_en: 'No, chew politely with mouth closed', emoji: '🤫', isCorrect: true },
              { id: 'opt2', text_ml: 'ശരിയാണ്, ശബ്ദമുണ്ടാക്കാം', text_en: 'Yes, make noise', emoji: '📢', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'team_challenge',
      gameTitle_ml: 'ഭക്ഷണ മര്യാദ ടീം ചലഞ്ച്',
      gameTitle_en: 'Table Etiquette Challenge'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 6: കായിക വികസനവും ടീം വർക്കും (Physical & Teamwork)
  // =========================================================================
  'secondary-m06': [
    {
      id: 'secondary-m06-l01',
      moduleId: 'secondary-m06',
      lessonNumber: 1,
      title_ml: 'ഒന്നിച്ചു കളിക്കാം – ടീം വർക്കിന്റെ സന്തോഷം',
      title_en: 'Playing Together – Joy of Teamwork',
      narration_ml: 'കളികളിൽ ജയവും തോൽവിയും ഉണ്ട്. പരസ്പരം കൈ കൊടുത്ത് പ്രോത്സാഹിപ്പിച്ചും കൂട്ടുകാരെ സഹായിച്ചും നമുക്ക് കളിക്കാം.',
      narration_en: 'In games, teamwork and sportsmanship are what matter most. Encourage and celebrate every friend.',
      visualLearning: {
        intro_ml: 'കായിക വിനോദങ്ങൾ ശരീരത്തെ ശക്തമാക്കുകയും സൗഹൃദങ്ങൾ ദൃഢമാക്കുകയും ചെയ്യുന്നു.',
        intro_en: 'Physical play builds gross motor agility, balance, and cooperative teamwork.',
        illustrations: [
          { id: 'tm1', title_ml: 'കൈകോർത്ത് മുന്നോട്ട്', title_en: 'Pass the Ball', emoji: '⚽', bg: 'bg-emerald-100', desc_ml: 'പന്ത് കൂട്ടുകാർക്ക് പാസ്സ് ചെയ്യുക' },
          { id: 'tm2', title_ml: 'ഊഴം പാലിക്കുക', title_en: 'Wait for Turn', emoji: '⏳', bg: 'bg-purple-100', desc_ml: 'മറ്റുള്ളവരുടെ ഊഴം തീരുന്നതുവരെ ക്ഷമയോടെ കാത്തിരിക്കുക' },
          { id: 'tm3', title_ml: 'കൈയടിച്ച് അഭിനന്ദിക്കുക', title_en: 'Cheer for Friends', emoji: '👏', bg: 'bg-amber-100', desc_ml: 'കൂട്ടുകാർ ഗോളടിക്കുമ്പോൾ സന്തോഷിക്കുക' }
        ],
        videoPath: '/media/secondary/module-06/lesson-01/main-concept.mp4',
        videoTitle: 'Teamwork and Physical Games',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'ടീം ചലഞ്ച് റിലേ',
        title_en: 'Classroom Team Challenge Relay',
        teacherGuide_ml: 'ഓരോ കുട്ടിയും ഊഴമനുസരിച്ച് വന്ന് പസിൽ കഷണം ശരിയായി വെക്കുക.',
        teacherGuide_en: 'Students collaborate to complete the group challenge on Classroom TV.',
        prompt_ml: 'ടീം പസിലിലെ അടുത്ത കഷണം ചേർക്കൂ!',
        prompt_en: 'Place the next piece of the team puzzle!',
        rounds: [
          { name: 'ആരവ്: ടീം പാസ്സ് 1', emoji: '⚽' },
          { name: 'ദിയ: ടീം പാസ്സ് 2', emoji: '🏀' },
          { name: 'അദ്വൈത്: ടീം പാസ്സ് 3', emoji: '🎾' },
          { name: 'ഫാത്തിമ: വിക്ടറി ഗോൾ!', emoji: '🏆' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – ടീം വർക്ക്',
        title_en: 'Individual Check – Teamwork',
        questions: [
          {
            id: 'q1',
            question_ml: 'കൂട്ടുകാരൻ കളിയിൽ തോറ്റാൽ നാം എന്തു ചെയ്യണം?',
            question_en: 'What should we do if our friend loses in a game?',
            options: [
              { id: 'opt1', text_ml: 'തോളിൽ തട്ടി ആശ്വസിപ്പിക്കുക, അടുത്ത തവണ നന്നായി ചെയ്യാൻ പറയുക', text_en: 'Comfort them and encourage for next time', emoji: '🤝', isCorrect: true },
              { id: 'opt2', text_ml: 'കളിയാക്കി ചിരിക്കുക', text_en: 'Make fun of them', emoji: '😜', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'team_challenge',
      gameTitle_ml: 'ടീം ചലഞ്ച് റിലേ കളി',
      gameTitle_en: 'Team Challenge Relay'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 7: സാമൂഹിക അവബോധം (Social Awareness - One for All)
  // =========================================================================
  'secondary-m07': [
    {
      id: 'secondary-m07-l01',
      moduleId: 'secondary-m07',
      lessonNumber: 1,
      title_ml: 'സമൂഹത്തിൽ പരസ്പരം സഹായിക്കാം',
      title_en: 'Helping Each Other in the Community',
      narration_ml: 'മുതിർന്നവരെ ബഹുമാനിക്കുക, പ്രത്യേക പരിഗണന ആവശ്യമുള്ളവരെ സഹായിക്കുക, പൊതുസ്ഥലങ്ങൾ വൃത്തിയായി സൂക്ഷിക്കുക.',
      narration_en: 'Respect elders, assist those in need, and care for community parks and shared spaces.',
      visualLearning: {
        intro_ml: 'നാം ഓരോരുത്തരും സമൂഹത്തിന്റെ ഭാഗമാണ്. പരസ്പര സഹായം സമൂഹത്തെ മനോഹരമാക്കുന്നു.',
        intro_en: 'Active community awareness instills empathy and civic responsibility.',
        illustrations: [
          { id: 'so1', title_ml: 'മുതിർന്നവരെ സഹായിക്കുക', title_en: 'Help Elders', emoji: '👵', bg: 'bg-pink-100', desc_ml: 'റോഡ് മുറിച്ചുകടക്കാൻ സഹായിക്കുക' },
          { id: 'so2', title_ml: 'പൊതുസ്ഥലങ്ങൾ സംരക്ഷിക്കുക', title_en: 'Protect Public Spaces', emoji: '🌳', bg: 'bg-emerald-100', desc_ml: 'ചവറുകൾ വേസ്റ്റ് ബിന്നിൽ മാത്രം നിക്ഷേപിക്കുക' },
          { id: 'so3', title_ml: 'ശാന്തമായി വരി നിൽക്കുക', title_en: 'Stand in Queue', emoji: '🚶', bg: 'bg-purple-100', desc_ml: 'ബസ്സ് കയറുമ്പോഴും ടിക്കറ്റ് എടുക്കുമ്പോഴും വരി പാലിക്കുക' }
        ],
        videoPath: '/media/secondary/module-07/lesson-01/main-concept.mp4',
        videoTitle: 'Social Awareness and Caring with Ollie',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'നല്ല ശീലങ്ങൾ തിരഞ്ഞെടുക്കാം',
        title_en: 'Civic Habits Choice',
        teacherGuide_ml: 'ടിവിയിൽ വരുന്ന ചിത്രങ്ങളിൽ നിന്ന് നല്ല സാമൂഹിക പ്രവർത്തികൾ കുട്ടികൾ തിരഞ്ഞെടുക്കുക.',
        teacherGuide_en: 'Students pick kind helpful actions on Classroom TV.',
        prompt_ml: 'സഹായകരമായ നല്ല പ്രവർത്തി ഏതാണ്?',
        prompt_en: 'Which is a caring helpful action?',
        rounds: [
          { name: 'ആരവ്: ചവറ്റുകുട്ടയിൽ വേസ്റ്റ് ഇടൽ', emoji: '🗑️' },
          { name: 'ദിയ: മുത്തശ്ശിയെ പിടിച്ചു നടത്തൽ', emoji: '👵' },
          { name: 'അദ്വൈത്: ക്യൂ പാലിക്കൽ', emoji: '🚶' },
          { name: 'ഫാത്തിമ: ചെടികൾ നനയ്ക്കൽ', emoji: '🌱' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – സാമൂഹിക അവബോധം',
        title_en: 'Individual Check – Civic Habits',
        questions: [
          {
            id: 'q1',
            question_ml: 'റോഡരികിലോ ക്ലാസ്സിലോ കിടക്കുന്ന വേസ്റ്റ് എവിടെ ഇടണം?',
            question_en: 'Where should waste paper or wrappers be disposed?',
            options: [
              { id: 'opt1', text_ml: 'ചവറ്റുകുട്ടയിൽ (വേസ്റ്റ് ബിൻ)', text_en: 'In the waste bin', emoji: '🗑️', isCorrect: true },
              { id: 'opt2', text_ml: 'തറയിൽ വലിച്ചെറിയുക', text_en: 'Throw on the floor', emoji: '❌', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'family_match',
      gameTitle_ml: 'കുടുംബാംഗങ്ങളെ തിരിച്ചറിയാം കളി',
      gameTitle_en: 'Community Family Match'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 8: ശാരീരിക ആരോഗ്യം – സൂംബാ ഡാൻസ് (Zumba Dance)
  // =========================================================================
  'secondary-m08': [
    {
      id: 'secondary-m08-l01',
      moduleId: 'secondary-m08',
      lessonNumber: 1,
      title_ml: 'സൂംബാ ഡാൻസ് – താളത്തിനൊപ്പം ചുവടുവെക്കാം',
      title_en: 'Zumba Fitness – Stepping to the Rhythm',
      narration_ml: 'സംഗീതത്തിന്റെ താളത്തിനൊപ്പം ആടിപ്പാടി വ്യായാമം ചെയ്യാം. സൂംബാ ഡാൻസ് നമ്മുടെ ഹൃദയത്തിനും പേശികൾക്കും ആരോഗ്യം നൽകുന്നു.',
      narration_en: 'Dance and groove to uplifting music! Gentle Zumba fitness builds aerobic endurance and joy.',
      visualLearning: {
        intro_ml: 'സംഗീതവും ചലനവും ചേരുമ്പോൾ മനസ്സിന് ഉന്മേഷവും ശരീരത്തിന് കരുത്തും ലഭിക്കുന്നു.',
        intro_en: 'Rhythmic aerobic movement releases happy endorphins and improves coordination.',
        illustrations: [
          { id: 'zm1', title_ml: 'കൈ വീശി ചുവടുവെക്കാം', title_en: 'Wave Hands & Step', emoji: '💃', bg: 'bg-pink-100', desc_ml: 'സംഗീതത്തിന്റെ താളത്തിൽ ചുവടുകൾ' },
          { id: 'zm2', title_ml: 'ചാടാം കുതിക്കാം', title_en: 'Gentle Hop', emoji: '🕺', bg: 'bg-yellow-100', desc_ml: 'രണ്ടു കാലിലും തുല്യമായി ചാടുക' },
          { id: 'zm3', title_ml: 'ദീർഘശ്വാസമെടുക്കാം', title_en: 'Cool Down Breath', emoji: '🌬️', bg: 'bg-sky-100', desc_ml: 'ഡാൻസ് കഴിഞ്ഞു ശാന്തമായി ശ്വാസമെടുക്കുക' }
        ],
        videoPath: '/media/secondary/module-08/lesson-01/main-concept.mp4',
        videoTitle: 'Zumba Dance Workout with Ollie',
        durationText: '5 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'താളത്തിനൊപ്പം ഡാൻസ് ചുവടുകൾ',
        title_en: 'Rhythm Dance Follow Relay',
        teacherGuide_ml: 'ടിവിയിൽ ഒല്ലി കാണിക്കുന്ന ചുവടുകൾ ഓരോ കുട്ടിയും ക്ലാസ്സിൽ അനുകരിച്ചു കാണിക്കുക.',
        teacherGuide_en: 'Students take turns following the cheerful dance poses displayed on Classroom TV.',
        prompt_ml: 'ഒല്ലിയുടെ ചുവടുകൾക്കൊപ്പം ഡാൻസ് ചെയ്യൂ!',
        prompt_en: 'Match the dance move shown on TV!',
        rounds: [
          { name: 'ആരവ്: സൈഡ് സ്റ്റെപ്പ്', emoji: '💃' },
          { name: 'ദിയ: കൈ വീശൽ', emoji: '🙌' },
          { name: 'അദ്വൈത്: കുതിച്ചുചാട്ടം', emoji: '🕺' },
          { name: 'ഫാത്തിമ: റൊട്ടേഷൻ', emoji: '✨' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – ശാരീരിക ആരോഗ്യം',
        title_en: 'Individual Check – Physical Health',
        questions: [
          {
            id: 'q1',
            question_ml: 'ഡാൻസ് ചെയ്യുമ്പോഴും വ്യായാമം ചെയ്യുമ്പോഴും ശരീരത്തിന് എന്തു ഗുണമാണ് ഉണ്ടാകുന്നത്?',
            question_en: 'What benefit does rhythmic dance exercise provide to our body?',
            options: [
              { id: 'opt1', text_ml: 'ഹൃദയത്തിനും ശരീരത്തിനും ഉന്മേഷവും ആരോഗ്യവും ലഭിക്കുന്നു', text_en: 'Improves heart health, stamina and joy', emoji: '❤️', isCorrect: true },
              { id: 'opt2', text_ml: 'രോഗങ്ങൾ ഉണ്ടാക്കുന്നു', text_en: 'Makes us ill', emoji: '❌', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'balloon_pop',
      gameTitle_ml: 'റിഥം ബലൂൺ കളി',
      gameTitle_en: 'Rhythm Balloon Game'
    }
  ],

  // =========================================================================
  // SECONDARY GROUP - MODULE 9: കലയും സർഗ്ഗാത്മകതയും (Art and Creativity)
  // =========================================================================
  'secondary-m09': [
    {
      id: 'secondary-m09-l01',
      moduleId: 'secondary-m09',
      lessonNumber: 1,
      title_ml: 'നിറങ്ങളും ചിത്രങ്ങളും കൊണ്ട് വിസ്മയം തീർക്കാം',
      title_en: 'Colours, Shapes and Creative Expression',
      narration_ml: 'ബ്രഷും ക്രയോണും ഉപയോഗിച്ച് പ്രകൃതിയുടെ മനോഹര ചിത്രങ്ങൾ വരയ്ക്കാം. വരയ്ക്കാനും വർണ്ണങ്ങൾ നൽകാനും ഒല്ലി നമ്മെ പഠിപ്പിക്കും.',
      narration_en: 'Unleash imagination with brushes, vibrant colours and friendly shapes guided by Ollie.',
      visualLearning: {
        intro_ml: 'വരയും പെയിന്റിംഗും ഏകാഗ്രതയും സർഗ്ഗാത്മകതയും വളർത്തുന്നു.',
        intro_en: 'Visual arts enhance fine motor control, creative focus and emotional expression.',
        illustrations: [
          { id: 'ar1', title_ml: 'നിറങ്ങൾ കൂട്ടിച്ചേർക്കാം', title_en: 'Mixing Colours', emoji: '🎨', bg: 'bg-purple-100', desc_ml: 'മഞ്ഞയും നീലയും ചേരുമ്പോൾ പച്ച നിറം' },
          { id: 'ar2', title_ml: 'പൂക്കളും മരങ്ങളും', title_en: 'Nature Art', emoji: '🌺', bg: 'bg-pink-100', desc_ml: 'മനോഹരമായ പൂക്കൾ വരയ്ക്കുക' },
          { id: 'ar3', title_ml: 'കടലാസ് ശില്പങ്ങൾ', title_en: 'Paper Origami', emoji: '🦢', bg: 'bg-sky-100', desc_ml: 'പേപ്പർ മടക്കി മനോഹര രൂപങ്ങൾ' }
        ],
        videoPath: '/media/secondary/module-09/lesson-01/main-concept.mp4',
        videoTitle: 'Creative Colouring Workshop',
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'ചായങ്ങൾ ചാലിക്കാം',
        title_en: 'Colour Palette Relay',
        teacherGuide_ml: 'ടിവിയിലെ ഡ്രോയിംഗിലേക്ക് ഓരോ കുട്ടിയായി ശരിയായ നിറങ്ങൾ തിരഞ്ഞെടുത്ത് ചേർക്കുക.',
        teacherGuide_en: 'Students take turns selecting palette colours to paint the collaborative classroom picture on TV.',
        prompt_ml: 'ചിത്രത്തിലെ സൂര്യന് ഏതു നിറം നൽകണം?',
        prompt_en: 'Which colour should we paint the sun?',
        rounds: [
          { name: 'ആരവ്: മഞ്ഞ (സൂര്യൻ)', emoji: '🟡' },
          { name: 'ദിയ: പച്ച (ഇലകൾ)', emoji: '🟢' },
          { name: 'അദ്വൈത്: നീല (ആകാശം)', emoji: '🔵' },
          { name: 'ഫാത്തിമ: ചുവപ്പ് (റോസാപ്പൂവ്)', emoji: '🔴' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – കല',
        title_en: 'Individual Check – Arts',
        questions: [
          {
            id: 'q1',
            question_ml: 'നീലയും മഞ്ഞയും ചായങ്ങൾ പരസ്പരം കൂട്ടിച്ചേർത്താൽ കിട്ടുന്ന നിറം ഏതാണ്?',
            question_en: 'What colour do you get when you mix Blue and Yellow?',
            options: [
              { id: 'opt1', text_ml: 'പച്ച (Green)', text_en: 'Green', emoji: '🟢', isCorrect: true },
              { id: 'opt2', text_ml: 'കറുപ്പ് (Black)', text_en: 'Black', emoji: '⚫', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'colour_hunt',
      gameTitle_ml: 'നിറങ്ങൾ കണ്ടെത്താം കളി',
      gameTitle_en: 'Colour Hunt Challenge'
    }
  ],

  // =========================================================================
  // VOCATIONAL GROUP - MODULE 1: ഗാർഡനിംഗ് & നഴ്സറി (Gardening & Nursery)
  // =========================================================================
  'vocational-m01': [
    {
      id: 'vocational-m01-l01',
      moduleId: 'vocational-m01',
      lessonNumber: 1,
      title_ml: 'ചെടികൾ നടലും നനയ്ക്കലും – ഗ്രീൻ തമ്പ്',
      title_en: 'Planting Seeds and Watering – Green Nursery',
      narration_ml: 'മണ്ണൊരുക്കൽ, വിത്തുപാകൽ, കൃത്യമായി വെള്ളമൊഴിക്കൽ എന്നിവ പൂന്തോട്ട നിർമ്മാണത്തിലെ പ്രധാന തൊഴിൽ നൈപുണ്യങ്ങളാണ്.',
      narration_en: 'Soil preparation, seed sowing, and gentle daily watering are essential nursery vocational skills.',
      visualLearning: {
        intro_ml: 'ചെടികളെ സ്നേഹത്തോടെ പരിപാലിക്കുന്നത് വരുമാനവും പ്രകൃതി സ്നേഹവും നൽകുന്നു.',
        intro_en: 'Gardening cultivates patience, sensory regulation, and self-sustaining vocational abilities.',
        illustrations: [
          { id: 'gd1', title_ml: 'മണ്ണൊരുക്കൽ', title_en: 'Soil Preparation', emoji: '🪴', bg: 'bg-amber-100', desc_ml: 'വളവും മണ്ണും ചേർത്ത് പോട്ടിംഗ് മിക്സ് ഉണ്ടാക്കുക' },
          { id: 'gd2', title_ml: 'വിത്ത് പാകൽ', title_en: 'Sowing Seeds', emoji: '🌱', bg: 'bg-mint-100', desc_ml: 'ശരിയായ ആഴത്തിൽ വിത്തുകൾ നടുക' },
          { id: 'gd3', title_ml: 'നനയ്ക്കൽ', title_en: 'Gentle Watering', emoji: '🚿', bg: 'bg-sky-100', desc_ml: 'സ്പ്രേയർ ഉപയോഗിച്ച് ചെടികൾ നനയ്ക്കുക' }
        ],
        videoPath: '/media/vocational/module-01/lesson-01/main-concept.mp4',
        videoTitle: 'School Garden & Nursery Workshop',
        durationText: '5 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: 'ഗാർഡനിംഗ് ടൂളുകൾ ക്രമീകരിക്കാം',
        title_en: 'Nursery Tool Relay',
        teacherGuide_ml: 'ടിവിയിൽ വരുന്ന തോട്ടം ഉപകരണങ്ങൾ ഓരോ കുട്ടിയായി തിരഞ്ഞെടുക്കുക.',
        teacherGuide_en: 'Students match gardening tools with their operational uses on TV.',
        prompt_ml: 'ചെടി നനയ്ക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം ഏതാണ്?',
        prompt_en: 'Which tool is used for watering plants?',
        rounds: [
          { name: 'ആരവ്: വാട്ടറിംഗ് കാൻ', emoji: '🚿' },
          { name: 'ദിയ: ചെടിച്ചട്ടി (പോട്ട്)', emoji: '🪴' },
          { name: 'അദ്വൈത്: തോട്ടം കൈക്കോട്ട് (ട്രവൽ)', emoji: '⛏️' },
          { name: 'ഫാത്തിമ: പച്ചവിത്തുകൾ', emoji: '🌱' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – ഗാർഡനിംഗ്',
        title_en: 'Individual Check – Gardening',
        questions: [
          {
            id: 'q1',
            question_ml: 'ചെടികൾക്ക് വളരാൻ ആവശ്യമായ പ്രധാന ഘടകങ്ങൾ ഏതെല്ലാമാണ്?',
            question_en: 'What are the main things plants need to grow healthy?',
            options: [
              { id: 'opt1', text_ml: 'മണ്ണ്, സൂര്യപ്രകാശം, വെള്ളം', text_en: 'Soil, sunlight, and water', emoji: '🌱', isCorrect: true },
              { id: 'opt2', text_ml: 'പ്ലാസ്റ്റിക് കവറുകൾ', text_en: 'Plastic covers', emoji: '🛍️', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'smart_workshop',
      gameTitle_ml: 'സ്മാർട്ട് നഴ്സറി വർക്ക്‌ഷോപ്പ്',
      gameTitle_en: 'Smart Nursery Manager'
    }
  ],

  // =========================================================================
  // VOCATIONAL GROUP - MODULE 6: പേപ്പർ ബാഗ് നിർമ്മാണം (Paper Bag Craft) - PRESERVED!
  // =========================================================================
  'vocational-m06': [
    {
      id: 'vocational-m06-l01',
      moduleId: 'vocational-m06',
      lessonNumber: 1,
      title_ml: 'പേപ്പർ ബാഗ് നിർമ്മാണവും വർക്ക്‌സ്‌പെയ്‌സും',
      title_en: 'Paper Bag Crafting & Workplace Neatness',
      narration_ml: 'നമ്മുടെ കൈകൾ കൊണ്ട് പരിസ്ഥിതി സൗഹൃദ പേപ്പർ ബാഗുകൾ നിർമ്മിക്കാം. മേശ വൃത്തിയായി സൂക്ഷിക്കാനും കൃത്യസമയത്ത് ജോലി പൂർത്തിയാക്കാനും പഠിക്കാം.',
      narration_en: 'Let us make eco-friendly paper bags with our own hands. Learn to organize the workstation and complete work on time.',
      visualLearning: {
        intro_ml: 'തൊഴിൽ എന്നാൽ സ്വന്തം അധ്വാനം കൊണ്ട് സന്തോഷവും വരുമാനവും അഭിമാനവും നേടുന്ന ഒന്നാണ്.',
        intro_en: 'A vocation brings pride, independence, and the joy of creating something useful for society.',
        illustrations: [
          { id: 'w1', title_ml: '1. പേപ്പർ മടക്കൽ', title_en: '1. Paper Folding', emoji: '📄', bg: 'bg-yellow-100', desc_ml: 'കൃത്യമായ അളവിൽ മടക്കുക' },
          { id: 'w2', title_ml: '2. പശ തേക്കൽ', title_en: '2. Applying Glue', emoji: '🧴', bg: 'bg-sky-100', desc_ml: 'അരികുകളിൽ വൃത്തിയായി പശ തേക്കുക' },
          { id: 'w3', title_ml: '3. പിടി പിടിപ്പിക്കൽ', title_en: '3. Attaching Handles', emoji: '🛍️', bg: 'bg-mint-100', desc_ml: 'ചരട് ഉറപ്പിച്ച് മനോഹരമായ ബാഗ്' },
          { id: 'w4', title_ml: '4. മേശ വൃത്തിയാക്കൽ', title_en: '4. Clean Workstation', emoji: '🧹', bg: 'bg-purple-100', desc_ml: 'പണി കഴിഞ്ഞാൽ മേശ തുടച്ചു വൃത്തിയാക്കുക' }
        ],
        videoPath: '/media/vocational/module-06/lesson-01/main-concept.mp4',
        videoTitle: 'Eco Paper Bag Workshop Demo',
        durationText: '5 mins'
      },
      classroomActivity: {
        type: 'step_sequencing',
        title_ml: 'തൊഴിൽ ഘട്ടങ്ങൾ ക്രമീകരിക്കൽ',
        title_en: 'Work Order Sequencing Relay',
        teacherGuide_ml: 'ക്ലാസ്സ് റൂം ടിവിയിൽ പേപ്പർ ബാഗ് നിർമ്മാണത്തിന്റെ ഘട്ടങ്ങൾ ചിതറി കിടക്കും. കുട്ടികൾ വന്ന് 1, 2, 3 ക്രമത്തിൽ അടുക്കണം.',
        teacherGuide_en: 'Work steps are scrambled on the big screen. Students arrange them in the proper procedural order.',
        prompt_ml: 'പേപ്പർ ബാഗ് ഉണ്ടാക്കാൻ ആദ്യം എന്തു ചെയ്യണം?',
        prompt_en: 'What is step 1 in making an eco paper bag?',
        rounds: [
          { name: 'ആരവ്: 1. പേപ്പർ അളന്നു മടക്കുക', emoji: '📄' },
          { name: 'ദിയ: 2. അരികുകളിൽ പശ തേക്കുക', emoji: '🧴' },
          { name: 'അദ്വൈത്: 3. അടിവശം മടക്കി ഒട്ടിക്കുക', emoji: '📦' },
          { name: 'ഫാത്തിമ: 4. കൈപ്പിടി ചരട് ഘടിപ്പിക്കുക', emoji: '🛍️' }
        ]
      },
      understandingCheck: {
        title_ml: 'വ്യക്തിഗത പരിശോധന – തൊഴിൽ ചിട്ടകൾ',
        title_en: 'Individual Check – Work Habits',
        questions: [
          {
            id: 'q1',
            question_ml: 'ജോലി കഴിഞ്ഞാൽ വർക്ക്‌സ്‌പെയ്‌സ് എന്തു ചെയ്യണം?',
            question_en: 'What should you do with your workstation after finishing work?',
            options: [
              { id: 'opt1', text_ml: 'സാധനങ്ങൾ അടുക്കി വൃത്തിയാക്കുക', text_en: 'Clean and organize table', emoji: '✨', isCorrect: true },
              { id: 'opt2', text_ml: 'എല്ലാം അലങ്കോലമായി ഇടുക', text_en: 'Leave it messy', emoji: '🗑️', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            question_ml: 'ഒരു കസ്റ്റമർ വരുമ്പോൾ എന്തു പറയണം?',
            question_en: 'What should you say when a customer arrives?',
            options: [
              { id: 'opt1', text_ml: 'നമസ്കാരം, എന്തു വേണം?', text_en: 'Namaskaram, how can I help?', emoji: '🙏', isCorrect: true },
              { id: 'opt2', text_ml: 'ദേഷ്യപ്പെടുക', text_en: 'Get angry', emoji: '😠', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: 'smart_workshop',
      gameTitle_ml: 'സ്മാർട്ട് വർക്ക്‌ഷോപ്പ് കളി',
      gameTitle_en: 'Smart Workshop Manager'
    }
  ]
};

// Generates a rich, dynamic 4-phase lesson structure tailored to any module with 4 rounds and 2+ randomized questions
export const getLessonsForModule = (moduleId, moduleInfo) => {
  if (LESSONS_DATABASE[moduleId]) {
    return LESSONS_DATABASE[moduleId];
  }

  const title_ml = moduleInfo ? moduleInfo.title_ml : 'പാഠം 1';
  const title_en = moduleInfo ? moduleInfo.title_en : 'Lesson 1';
  const groupCode = moduleInfo ? moduleInfo.groupCode : 'care';

  // Map appropriate game based on group and module nature
  const defaultGame =
    groupCode === 'care'
      ? 'picture_match'
      : groupCode === 'primary'
      ? 'balloon_pop'
      : groupCode === 'secondary'
      ? (moduleId.includes('m02') ? 'hygiene_routine' : moduleId.includes('m04') ? 'healthy_food_sort' : 'safe_unsafe')
      : (moduleId.includes('m03') ? 'healthy_food_sort' : moduleId.includes('m08') ? 'fraction_pizza' : 'smart_workshop');

  return [
    {
      id: `${moduleId}-l01`,
      moduleId: moduleId,
      lessonNumber: 1,
      title_ml: `${title_ml} – പ്രധാന ആശയം`,
      title_en: `${title_en} – Core Concept`,
      narration_ml: `ഹലോ! ${title_ml} എന്ന പാഠത്തിലേക്ക് സ്വാഗതം. ഒല്ലിയോടൊപ്പം നമുക്ക് രസകരമായി പഠിക്കാം.`,
      narration_en: `Welcome to ${title_en}! Let us discover and learn exciting concepts together with Ollie.`,
      visualLearning: {
        intro_ml: `${title_ml} കുട്ടികളിൽ പുതിയ അറിവും പ്രായോഗിക നൈപുണ്യവും വളർത്തുന്നു.`,
        intro_en: `${title_en} helps children develop new skills, confidence and practical understanding.`,
        illustrations: [
          { id: 'i1', title_ml: 'ആശയ പഠനം (Concept)', title_en: 'Key Concept', emoji: '💡', bg: 'bg-purple-100', desc_ml: 'പ്രധാന ആശയം മനസ്സിലാക്കാം' },
          { id: 'i2', title_ml: 'ജീവിതാനുഭവം (Application)', title_en: 'Real Life Example', emoji: '🌟', bg: 'bg-sky-100', desc_ml: 'നിത്യജീവിതവുമായി ബന്ധിപ്പിക്കാം' },
          { id: 'i3', title_ml: 'പ്രാക്ടീസ് (Hands-on)', title_en: 'Hands-on Practice', emoji: '🎨', bg: 'bg-mint-100', desc_ml: 'ചെയ്തു പഠിക്കാം' }
        ],
        videoPath: `/media/${groupCode === 'care' ? 'care-group' : groupCode}/module-01/lesson-01/main-concept.mp4`,
        videoTitle: `${title_en} - Visual Concept Video`,
        durationText: '4 mins'
      },
      classroomActivity: {
        type: 'turn_taking',
        title_ml: `${title_ml} – ക്ലാസ്സ് റൂം പങ്കാളിത്തം`,
        title_en: `${title_en} – Classroom Turn-Taking`,
        teacherGuide_ml: 'ക്ലാസ്സ് റൂം ടിവി സ്ക്രീൻ ഉപയോഗിച്ച് എല്ലാ കുട്ടികളെയും ഊഴമനുസരിച്ച് പ്രവർത്തനത്തിൽ പങ്കെടുപ്പിക്കുക.',
        teacherGuide_en: 'Engage all 4 students on Classroom TV with turn-taking and positive cheering.',
        prompt_ml: 'സ്ക്രീനിൽ വരുന്ന ശരിയായ ചിത്രം കണ്ടുപിടിക്കൂ!',
        prompt_en: 'Find the matching item on screen!',
        rounds: [
          { name: 'റൗണ്ട് 1: ആരവ് (Aarav)', emoji: '🎯' },
          { name: 'റൗണ്ട് 2: ദിയ (Diya)', emoji: '⭐' },
          { name: 'റൗണ്ട് 3: അദ്വൈത് (Advaith)', emoji: '🎨' },
          { name: 'റൗണ്ട് 4: ഫാത്തിമ (Fathima)', emoji: '🌟' }
        ]
      },
      understandingCheck: {
        title_ml: `വ്യക്തിഗത പരിശോധന – ${title_ml}`,
        title_en: `Individual Check – ${title_en}`,
        questions: [
          {
            id: 'cq1',
            question_ml: `${title_ml} എന്ന പാഠത്തിൽ നാം പഠിച്ച ശരിയായ ശീലം ഏതാണ്?`,
            question_en: `Which is the positive habit learned in ${title_en}?`,
            options: [
              { id: 'copt1', text_ml: 'ശ്രദ്ധയോടെയും സന്തോഷത്തോടെയും ചെയ്യുക', text_en: 'Do with care, focus and joy', emoji: '🌟', isCorrect: true },
              { id: 'copt2', text_ml: 'ദേഷ്യപ്പെടുകയോ അശ്രദ്ധ കാണിക്കുകയോ ചെയ്യുക', text_en: 'Get upset or neglect work', emoji: '❌', isCorrect: false }
            ]
          },
          {
            id: 'cq2',
            question_ml: 'നല്ല ശ്രമം നടത്തുന്ന കുട്ടികൾക്ക് ഒല്ലി നൽകുന്ന സമ്മാനം ഏതാണ്?',
            question_en: 'What reward does Ollie give for good effort and learning?',
            options: [
              { id: 'copt1', text_ml: 'തിളങ്ങുന്ന സ്വർണ്ണ നക്ഷത്രം', text_en: 'Sparkling Golden Star', emoji: '⭐', isCorrect: true },
              { id: 'copt2', text_ml: 'ഇരുണ്ട കല്ല്', text_en: 'Dark Pebble', emoji: '🪨', isCorrect: false }
            ]
          }
        ]
      },
      gameCode: defaultGame,
      gameTitle_ml: `${title_ml} ഗെയിം`,
      gameTitle_en: `${title_en} Interactive Game`
    }
  ];
};

export default LESSONS_DATABASE;
