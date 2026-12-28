# How to Add Lesson Videos (ADHD Learning World)

All lesson videos live inside `public/media/` and are connected to the app through one single file:

**`src/data/videoCatalog.js`**

You do **not** need to edit `VideoPlayer.jsx`, `VisualExplanation.jsx`, or any page component when adding a new video.

---

## Folder Structure (All 4 Learning Groups)

```text
public/media/
├── care-group/       (group code: 'care', modules 01–11)
├── primary/          (group code: 'primary', modules 01–07)
├── secondary/        (group code: 'secondary', modules 01–09)
└── vocational/       (group code: 'vocational', modules 01–09)
```

Inside each group folder, use two-digit module and lesson numbers:

```text
public/media/<group-folder>/module-<XX>/lesson-<YY>/<video-file>.mp4
```

Example (Care Group, Module 01, Lesson 07):

```text
public/media/care-group/module-01/lesson-07/lesson7.mp4.mp4
```

---

## Step-by-Step: Adding a New Video

### Step 1: Create the lesson video folder
Create folders matching the group, module number, and lesson number (with leading zeros: `01`, `02`, ... `09`, `10`, `11`).

Example for Primary Group, Module 03, Lesson 02:
```text
public/media/primary/module-03/lesson-02/
```

### Step 2: Copy your MP4 video into that folder
Paste your `.mp4` file inside the folder you just created.

### Step 3: Name the video file cleanly
Use lowercase letters, numbers, hyphens, and **no spaces**. Recommended name:
- `main-concept.mp4` (single video)
- `lesson7.mp4` or `part-1.mp4`, `part-2.mp4` (multiple videos in the same lesson)

> **Windows tip:** Make sure File Explorer doesn't accidentally create a double extension like `lesson7.mp4.mp4`. Turn on **View → Show → File name extensions** to check the exact filename. Whatever the exact filename is on disk must match Step 4.

### Step 4: Connect the video in `src/data/videoCatalog.js`
Open `src/data/videoCatalog.js` and add an entry inside `VIDEO_CATALOG` using the **lesson ID** as the key:

- Care Group: `'care-m01-l02'`
- Primary: `'primary-m03-l02'`
- Secondary: `'secondary-m02-l01'`
- Vocational: `'vocational-m06-l02'`

Copy-paste template:

```js
  'primary-m03-l02': [
    {
      id: 'v-prim-03-02',
      title_ml: 'പാഠത്തിന്റെ മലയാളം തലക്കെട്ട്',
      title_en: 'Lesson Title in English',
      videoUrl: buildLessonMediaPath({
        group: 'primary',       // 'care' | 'primary' | 'secondary' | 'vocational'
        moduleNumber: 3,        // 1, 2, 3, ...
        lessonNumber: 2,        // 1, 2, 3, ...
        fileName: 'main-concept.mp4'
      }),
      thumbnailUrl: '',
      duration: 0,
      hasOriginalAudio: true,   // true = video has its own audio (stops Ollie auto-speech)
      description_ml: 'വീഡിയോയുടെ ചെറിയ വിവരണം മലയാളത്തിൽ.',
      description_en: 'Short description of the video in English.'
    }
  ],
```

> **Multiple videos for one lesson?** Just add a second `{ ... }` object inside the same `[ ... ]` array! The app automatically shows video switcher buttons.

### Step 5: Add the lesson in `src/data/lessonsData.js` (only if the lesson doesn't exist yet)
- If the lesson ID already exists in `src/data/lessonsData.js`, you are done after Step 4!
- If it is a brand-new lesson, add its object to `LESSONS_DATABASE['<group>-m<XX>']` in `src/data/lessonsData.js` (copy an existing lesson such as `care-m01-l07` and update `id`, `lessonNumber`, `title_ml`, `title_en`, `illustrations`, `classroomActivity`, `understandingCheck`, and `gameCode`). You do **not** need to repeat the `videoPath` inside `lessonsData.js` — `VisualExplanation.jsx` automatically reads it from `src/data/videoCatalog.js`.

### Step 6: Test the video and audio
1. Run `npm run dev` (or `npm run build && npm run preview`).
2. Open the lesson as a **Student**, **Teacher**, or in **Classroom TV** mode.
3. Confirm:
   - The lesson appears in the lesson list.
   - The video loads (no Ollie placeholder fallback).
   - Audio is unmuted by default and plays clearly without overlapping speech narration.
   - Mute/Unmute, Pause/Play, and Fullscreen buttons work.

---

## Troubleshooting

- **Seeing the Ollie placeholder instead of the video?**
  Check that:
  1. The folder path matches `/media/<group-folder>/module-XX/lesson-YY/` exactly.
  2. The `fileName` in `src/data/videoCatalog.js` matches the actual filename on disk (including `.mp4` vs `.mp4.mp4`).
  3. The key in `VIDEO_CATALOG` matches the lesson `id` in `src/data/lessonsData.js`.
- **No sound?**
  Make sure the MP4 file itself contains an audio track and the video player's Mute button is not toggled off.
