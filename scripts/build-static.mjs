import { rm, mkdir, copyFile, cp, readFile, writeFile, access, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import vm from "node:vm";

const root = process.cwd();
const dist = join(root, "dist");

const TTS_MODEL_ID = "gpt-4o-mini-tts-2025-12-15";
const TTS_PROFILE = "teacher-v1";
const TTS_MASTER_PACE = "natural";

async function exists(path) {
  try { await access(path); return true; }
  catch { return false; }
}

async function copy(relative) {
  const from = join(root, relative);
  const to = join(dist, relative);
  await mkdir(dirname(to), { recursive: true });
  await copyFile(from, to);
}

function normalizeText(s = "") {
  return String(s)
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[^a-z0-9' ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collectLessonSentences(lesson) {
  const out = [];
  const seen = new Set();

  const add = (en, vi = "") => {
    if (typeof en !== "string") return;
    en = en.trim();
    vi = typeof vi === "string" ? vi.trim() : "";
    const key = normalizeText(en);
    if (!key || seen.has(key) || !/[a-z]/i.test(en) || /^\//.test(en)) return;
    seen.add(key);
    out.push({ en, vi });
  };

  const addPairs = (items) => (items || []).forEach((x) => {
    if (Array.isArray(x) && typeof x[0] === "string") add(x[0], x[1] || "");
  });

  addPairs(lesson?.introExamples);

  if (lesson?.layout === "sectioned-pattern") {
    (lesson.sections || []).forEach((section) => {
      (section.blocks || []).forEach((block) => {
        if (block?.type === "sentences") addPairs(block.items);
        if (block?.type === "dialogs") {
          (block.items || []).forEach((dialog) => {
            (dialog.rows || []).forEach((row) => add(row[1], row[2] || ""));
          });
        }
      });
    });
  } else {
    const u = lesson?.ui || {};
    const p = u.pronunciation || {};
    const comp = u.comparison || {};
    const q = u.questions || {};

    if (p.exampleSentence) add(p.exampleSentence, p.exampleMeaning || "");
    addPairs(p.contrastSentences);
    addPairs(comp.examples);
    if (Array.isArray(comp.homeSentence)) add(comp.homeSentence[0], comp.homeSentence[1] || "");
    if (Array.isArray(comp.publicSentence)) add(comp.publicSentence[0], comp.publicSentence[1] || "");
    addPairs(lesson?.sentences20);
    addPairs(lesson?.work);
    addPairs(lesson?.restaurantNouns);
    (lesson?.buildSteps || []).forEach((x) => Array.isArray(x) && add(x[1], x[2] || ""));
    (lesson?.dialogs || []).forEach((dialog) => {
      (dialog.rows || []).forEach((row) => add(row[1], row[2] || ""));
    });
    addPairs(lesson?.questions);
    addPairs(q.answers);
    if (u?.work?.calloutSentence) add(u.work.calloutSentence, u.work.calloutMeaning || "");
    if (u?.restaurant?.leftExample) add(u.restaurant.leftExample, "");
    if (u?.restaurant?.rightExample) add(u.restaurant.rightExample, "");
  }

  return out;
}

function collectLessonAudioExtras(lesson) {
  const out = [];
  const seen = new Set();

  const add = (text) => {
    if (typeof text !== "string") return;
    const value = text.trim();
    const key = normalizeText(value);
    if (!key || seen.has(key) || !/[a-z]/i.test(value)) return;
    seen.add(key);
    out.push(value);
  };

  (lesson?.sections || []).forEach((section) => {
    (section.blocks || []).forEach((block) => {
      if (block?.type === "chips") {
        (block.items || []).forEach((item) => {
          if (Array.isArray(item)) add(item[0]);
        });
      }
    });
  });

  return out;
}

function detectLanguage(text) {
  return /[\u3040-\u30ff\u3400-\u9fff]/.test(String(text || "")) ? "ja-JP" : "en-US";
}

function voiceFor(language) {
  return /^ja/i.test(language || "") ? "cedar" : "marin";
}

function ttsHash(text, language, voice) {
  return createHash("sha256")
    .update([TTS_MODEL_ID, TTS_PROFILE, voice, language, TTS_MASTER_PACE, String(text)].join("|"), "utf8")
    .digest("hex");
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const file of ["index.html", "daily-reading-120.css", "daily-reading-120-data.js", "daily-reading-120.js", "styles.css", "app-shell-v53.css", "reading-studio.css", "easy-play-theme-v58.css", "study-plan-60.css", "daily-80-v60.css", "vocab-arcade.css", "book-2100.css", "book-2100-mobile.css", "book-2100-data.js", "book-2100-steps-03-06.js", "book-2100-steps-07-12.js", "book-2100-steps-13-18.js", "book-2100-steps-19-23.js", "book-2100-steps-24-29.js", "book-2100-steps-30-33.js", "book-2100-collocations-core.js", "book-2100-collocations-001-073.js", "book-2100-collocations-074-134.js", "book-2100-collocations-135-194.js", "book-2100-collocations-195-254.js", "book-2100-collocations-255-316.js", "book-2100-collocations-317-376.js", "book-2100-collocations-377-400.js", "book-2100-srs.js", "book-2100-cloud.js", "book-2100-deep-001-100.js","book-2100-deep-101-200.js","book-2100-deep-201-300.js","book-2100-deep-301-400.js","book-2100-grammar.js", "reading-background-audio.js", "book-2100-background.js", "book-2100-listening.js", "book-2100-listening.css", "pattern-80-round1-data.js", "pattern-80-listening.js", "pattern-80-listening.css", "pattern-80-hints.js", "pattern-80-cloud.js", "pattern-80-study.js", "pattern-80-study.css", "book-2100.js", "manifest.webmanifest", "sw.js"]) {
  await copy(file);
}

if (await exists(join(root, "icons"))) {
  await cp(join(root, "icons"), join(dist, "icons"), { recursive: true });
}

// Publish the Vietnamese Grade 1 mini-app as part of the same GitHub Pages artifact.
if (await exists(join(root, "tieng-viet-lop-1"))) {
  await cp(
    join(root, "tieng-viet-lop-1"),
    join(dist, "tieng-viet-lop-1"),
    { recursive: true }
  );
}

const indexSource = await readFile(join(root, "data/content-index.js"), "utf8");
const sourceMatches = [...indexSource.matchAll(/source:\s*"([^"]+\.js)"/g)]
  .map((match) => match[1].replace(/^\.\//, ""));

const runtimeFiles = [
  "data/content-index.js",
  "data/content-loader.js",
  "data/english/patterns/specs-13-80.js",
    "data/english/core-dictionary.js",
  "data/english/tenses.js",
  "platform-data.js",
  "catalog.js",
  "ai-tts.js",
  "reading-background-audio.js",
  ...Array.from({length:14},(_,i)=>"data/english/speaking-week-"+String(i+1).padStart(2,"0")+".js"),
  ...Array.from({length:7},(_,i)=>"data/english/speaking-vi-"+String(i*10+1).padStart(2,"0")+"-"+String(i*10+10).padStart(2,"0")+".js"),
  "data/english/speaking-program.js",
  "data/english/reading-phrase-meanings.js",
  "data/english/speaking-vocab-01.js",
  "data/english/speaking-vocab-02.js",
  "data/english/speaking-vocab-03.js",
  "data/english/speaking-reference.js",
  "data/english/speaking-day01-deep-dive.js",
  "data/english/speaking-deep-ui.js",
  "data/english/reading-reference-ui.js",
  ...sourceMatches,
  "data/english/patterns/supplements-13-80.js",
  "data/english/unique-chunk-bank.js",
  "cloud-sync.js",
  "ai-coach.js",
  "personalization-engine.js",
  "data/english/active-study-packs.js",
  "data/english/chunk-usage-vi.js",
  "vocabulary-trainer.js",
  "data/english/unique-study-chunks.js",
  "shadowing-v2.js",
  "chunk-listener.js",
  "english-challenge.js",
  "daily-learning-v52.js",
  "study-plan-60.js",
  "daily-80-v60.js",
  "reading-studio.js",
  "vocab-arcade.js",
  "app.js"
];

const uniqueFiles = [...new Set(runtimeFiles)];

// Guard against a recurring class of UI bugs:
// $() returns one Element; collection methods must use the collection selector helper.
const selectorGuardFiles = ["app.js", "vocabulary-trainer.js", "shadowing-v2.js"];
const badSingleSelectorCalls = [];
for (const relative of selectorGuardFiles) {
  const source = await readFile(join(root, relative), "utf8");
  for (const match of source.matchAll(/(?<!\$)\$\([^\n;]+\)\.(forEach|map|filter|some|every)\s*\(/g)) {
    badSingleSelectorCalls.push(relative + ": " + match[0]);
  }
}
if (badSingleSelectorCalls.length) {
  throw new Error(
    "Invalid single-element selector used with a collection method. Use the collection selector helper instead:\n" +
    badSingleSelectorCalls.join("\n")
  );
}

// Guard the selector helper itself. Three dollar signs before "(" is always a typo.
const badSelectorAliases = [];
const invalidSelectorAlias = String.fromCharCode(36, 36, 36) + "(";
for (const relative of uniqueFiles) {
  const source = await readFile(join(root, relative), "utf8");
  if (source.includes(invalidSelectorAlias)) badSelectorAliases.push(relative + ": invalid three-dollar selector");
}
if (badSelectorAliases.length) {
  throw new Error(
    "Invalid selector helper alias detected. Use the one-element or collection selector helper correctly:\n" +
    badSelectorAliases.join("\n")
  );
}

const runtimeParts = [
  "window.__LS_RUNTIME_STARTED = true;",
  "window.LS_AUDIO_CACHE = new Set([]);"
];

for (const relative of uniqueFiles) {
  const source = await readFile(join(root, relative), "utf8");
  runtimeParts.push("\n// ===== " + relative + " =====\n" + source);
}

const runtimeSource = runtimeParts.join("\n");
new vm.Script(runtimeSource, { filename: "language-studio-runtime.js" });

await writeFile(join(dist, "runtime.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261112-word-blaster-v1.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261007-hide-parent-hint-v51.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261013-daily-v52.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261019-app-v53.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261020-patterns-80.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261020-patterns-80-final.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261020-chunk-rich-v54.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261020-unique-chunks-v55.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261021-reading-v56.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261021-reading-v57.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261022-easy-play-v58.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261022-strict60-v59.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261026-daily80-v60.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261027-daily80-v60b.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261027-daily80-v61.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261027-daily80-v61b.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261027-daily80-v61c.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261028-daily80-v61d.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261028-daily80-v62.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261028-daily80-v62b.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261102-speaking70.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261102-speaking70-vi.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261103-speaking70-loop.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261103-speaking70-two-modes.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-audio-stop-fix.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-reading-reference-v71.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-reading-reference-v72.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-vocab-writing-v73.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-vocab-writing-v73b.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-vocab-writing-v73c.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-recall-focus-v74.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-no-vocab-player-v75.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261104-vocab-only-v76.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261105-day01-deep-v77.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261105-day01-deep-v78.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261107-recall-dock-v79.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261107-reading-audio-v80.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261107-content-error-fix-v81.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261110-background-audio-v82.js"), runtimeSource, "utf8");
await writeFile(join(dist, "runtime-20261110-background-rate-v83.js"), runtimeSource, "utf8");

// Build an allow-list for cloud TTS. The Edge Function accepts only hashes
// present in this manifest, so arbitrary public text cannot trigger OpenAI.
const context = vm.createContext({ window: { CONTENT_REGISTRY: {} } });
{
  const specs = await readFile(join(root, "data/english/patterns/specs-13-80.js"),"utf8");
  vm.runInContext(specs,context,{filename:"data/english/patterns/specs-13-80.js"});
}

{
  const dictionarySource = await readFile(join(root, "data/english/core-dictionary.js"), "utf8");
  vm.runInContext(dictionarySource, context, { filename: "data/english/core-dictionary.js" });

  const tensesSource = await readFile(join(root, "data/english/tenses.js"), "utf8");
  vm.runInContext(tensesSource, context, { filename: "data/english/tenses.js" });
}
for (const relative of [...new Set(sourceMatches.filter((p) => p.startsWith("data/english/patterns/")))]) {
  const source = await readFile(join(root, relative), "utf8");
  vm.runInContext(source, context, { filename: relative });
}

const entries = {};
for (const lesson of Object.values(context.window.CONTENT_REGISTRY || {})) {
  if (!lesson || lesson.language !== "en" || lesson.category !== "patterns") continue;
  const allowedAudio = [
    ...collectLessonSentences(lesson).map((item) => ({ text: item.en, kind: "sentence" })),
    ...collectLessonAudioExtras(lesson).map((text) => ({ text, kind: "phrase" }))
  ];

  for (const item of allowedAudio) {
    const language = detectLanguage(item.text);
    const voice = voiceFor(language);
    const hash = ttsHash(item.text, language, voice);
    const existing = entries[hash];
    if (existing) {
      if (!existing.lessonIds.includes(lesson.id)) existing.lessonIds.push(lesson.id);
      if (!existing.kinds.includes(item.kind)) existing.kinds.push(item.kind);
      continue;
    }
    entries[hash] = {
      text: item.text,
      language,
      voice,
      lessonIds: [lesson.id],
      kinds: [item.kind]
    };
  }
}

function addManifestAudio(text, kind, lessonId) {
  if (typeof text !== "string" || !text.trim()) return;
  const clean = text.trim();
  const language = detectLanguage(clean);
  const voice = voiceFor(language);
  const hash = ttsHash(clean, language, voice);
  const existing = entries[hash];
  if (existing) {
    if (lessonId && !existing.lessonIds.includes(lessonId)) existing.lessonIds.push(lessonId);
    if (!existing.kinds.includes(kind)) existing.kinds.push(kind);
    return;
  }
  entries[hash] = {
    text: clean,
    language,
    voice,
    lessonIds: lessonId ? [lessonId] : [],
    kinds: [kind]
  };
}

// Allowlist all 70 user-supplied mini-speech sentences and their collocations.
{
  const readerWindow={SPEAKING_PROGRAM_RAW:[]};
  const readerContext=vm.createContext({window:readerWindow});
  for(const relative of [
    ...Array.from({length:14},(_,i)=>"data/english/speaking-week-"+String(i+1).padStart(2,"0")+".js"),
    "data/english/speaking-program.js"
  ]){
    const source=await readFile(join(root,relative),"utf8");
    vm.runInContext(source,readerContext,{filename:relative});
  }
  if(readerWindow.SPEAKING_PROGRAM?.length!==70)throw Error("Expected 70 complete speaking lessons in TTS manifest");

  // The reading tab plays full sentences, but the Vocabulary tab plays
  // standalone lower-case words and contextual chunks. Those exact button
  // payloads must be in the cloud allow-list too; otherwise a 403/404
  // response forces an unreliable deferred browser-voice fallback on iOS.
  readerWindow.CORE_DICTIONARY=context.window.CORE_DICTIONARY||{};
  for(const relative of [
    "data/english/reading-phrase-meanings.js",
    "data/english/speaking-vocab-01.js",
    "data/english/speaking-vocab-02.js",
    "data/english/speaking-vocab-03.js",
    "data/english/speaking-reference.js"
  ]){
    const source=await readFile(join(root,relative),"utf8");
    vm.runInContext(source,readerContext,{filename:relative});
  }
  if(typeof readerWindow.SPEAKING_REFERENCE?.wordsFor!=="function"||
     typeof readerWindow.SPEAKING_REFERENCE?.phrasesFor!=="function"){
    throw Error("Reading pronunciation reference failed to initialize");
  }
  for(const story of readerWindow.SPEAKING_PROGRAM){
    // Each complete passage is one MP3. Never concatenate short tracks at
    // playback time: iOS may suspend JS between files when the phone locks.
    const passage=(story.lines||[]).map(row=>row[0]).join(" ").trim();
    if(passage)addManifestAudio(passage,"reading-full-passage",story.id);
    for(const row of story.lines||[])addManifestAudio(row[0],"reading-sentence",story.id);
    for(const phrase of story.targetChunks||[])addManifestAudio(phrase,"reading-phrase",story.id);
    for(const word of readerWindow.SPEAKING_REFERENCE.wordsFor(story)){
      addManifestAudio(word.term,"reading-word",story.id);
    }
    for(const phrase of readerWindow.SPEAKING_REFERENCE.phrasesFor(story)){
      addManifestAudio(phrase.name,"reading-vocab-phrase",story.id);
    }
  }
}

// Individual dictionary words are allowed for on-demand mobile pronunciation.
// They are generated only when the learner taps the speaker; the manifest itself
// does not pre-generate audio.
Object.keys(context.window.CORE_DICTIONARY || {}).forEach((word) => {
  addManifestAudio(normalizeText(word), "word", "core-dictionary");
});

// Supplement packs rely on the same lesson source loaded above.
{
  const extras = await readFile(join(root, "data/english/patterns/supplements-13-80.js"), "utf8");
  vm.runInContext(extras, context, { filename: "data/english/patterns/supplements-13-80.js" });
}

// The chunk trainer and commute player speak the exact Flashcard material.
// Allow every chunk plus every full example sentence used by the active-study cards.
{
  const activeStudySource = await readFile(join(root, "data/english/active-study-packs.js"), "utf8");
  vm.runInContext(activeStudySource, context, { filename: "data/english/active-study-packs.js" });
  Object.values(context.window.ACTIVE_STUDY_PACKS || {}).forEach((pack) => {
    const lessonId = String(pack.lessonId || "");
    [
      ...(pack.activeChunks || []),
      ...(pack.recognitionChunks || []),
      ...(pack.buildingBlocks || [])
    ].forEach((row) => {
      if (!Array.isArray(row)) return;
      if (typeof row[0] === "string") addManifestAudio(row[0], "active-chunk", lessonId);
      if (typeof row[2] === "string") addManifestAudio(row[2], "flashcard-sentence", lessonId);
    });
    (pack.deepSentences || []).forEach((row) => {
      if (Array.isArray(row) && typeof row[0] === "string") {
        addManifestAudio(row[0], "flashcard-sentence", lessonId);
      }
    });
  });

  Object.values(context.window.CHUNK_USAGE_EXAMPLES || {}).forEach((examples) => {
    (Array.isArray(examples) ? examples : []).forEach((text) => {
      if (typeof text === "string" && text.trim()) {
        addManifestAudio(text, "chunk-usage-example", "english-active-chunks");
      }
    });
  });

  const usageViSource = await readFile(join(root, "data/english/chunk-usage-vi.js"), "utf8");
  vm.runInContext(usageViSource, context, { filename: "data/english/chunk-usage-vi.js" });
  const trainerSource = await readFile(join(root, "vocabulary-trainer.js"), "utf8");
  vm.runInContext(trainerSource, context, { filename: "vocabulary-trainer.js" });
  for (const relative of ["data/english/unique-chunk-bank.js", "data/english/unique-study-chunks.js"]) {
    const code=await readFile(join(root,relative),"utf8");
    vm.runInContext(code,context,{filename:relative});
  }
  Object.values(context.window.ACTIVE_STUDY_PACKS || {}).forEach((pack) => {
    (context.window.VocabularyTrainer?.usageSupplementChunks?.(pack) || []).forEach((card) => {
      if (typeof card?.baseEn === "string" && card.baseEn.trim()) {
        addManifestAudio(card.baseEn, "usage-supplement", String(pack.lessonId || ""));
      }
    });
  });
}

for (const lesson of Object.values(context.window.CONTENT_REGISTRY || {})) {
  if (!lesson || lesson.language !== "en" || lesson.category !== "patterns") continue;
  Object.keys(lesson.dictionary || {}).forEach((word) => {
    addManifestAudio(normalizeText(word), "word", lesson.id);
  });
}



const vietnameseAudioSource = join(root, "tieng-viet-lop-1/audio-phrases.json");
if (await exists(vietnameseAudioSource)) {
  const viData = JSON.parse(await readFile(vietnameseAudioSource, "utf8"));
  const language = String(viData.language || "vi-VN");
  const voice = String(viData.voice || "coral");
  const lessonId = String(viData.lessonId || "tv1-bai-001");

  for (const rawText of viData.items || []) {
    const clean = String(rawText || "").trim();
    if (!clean) continue;
    const hash = ttsHash(clean, language, voice);
    const existing = entries[hash];
    if (existing) {
      if (!existing.lessonIds.includes(lessonId)) existing.lessonIds.push(lessonId);
      if (!existing.kinds.includes("vietnamese-grade1")) existing.kinds.push("vietnamese-grade1");
      continue;
    }
    entries[hash] = {
      text: clean,
      language,
      voice,
      lessonIds: [lessonId],
      kinds: ["vietnamese-grade1"]
    };
  }
}

const guide = context.window.TENSES_GUIDE;
if (guide) {
  const addGuideAudio = (text, kind = "tense-guide") => {
    if (typeof text !== "string" || !text.trim()) return;
    const clean = text.trim();
    const language = detectLanguage(clean);
    const voice = voiceFor(language);
    const hash = ttsHash(clean, language, voice);
    const existing = entries[hash];
    if (existing) {
      if (!existing.lessonIds.includes("english-tenses-guide")) existing.lessonIds.push("english-tenses-guide");
      if (!existing.kinds.includes(kind)) existing.kinds.push(kind);
      return;
    }
    entries[hash] = {
      text: clean,
      language,
      voice,
      lessonIds: ["english-tenses-guide"],
      kinds: [kind]
    };
  };

  (guide.tenses || []).forEach((tense) => {
    (tense.examples || []).forEach((item) => Array.isArray(item) && addGuideAudio(item[0], "tense-example"));
  });

  (guide.keyContrasts || []).forEach((group) => {
    (group.examples || []).forEach((item) => Array.isArray(item) && addGuideAudio(item[0], "tense-contrast"));
  });

  (guide.practice || []).forEach((item) => addGuideAudio(item.answer, "tense-practice"));
}

// Vietnamese Grade 1 lessons use the same central TTS/cache architecture.
// Their lesson files expose exact text that is safe to synthesize on demand.
const vietnameseDir = join(root, "tieng-viet-lop-1");
if (await exists(vietnameseDir)) {
  const vietnameseLessonFiles = (await readdir(vietnameseDir))
    .filter((name) => /^lesson(?:\\d+|-[a-z0-9-]+)\\.js$/i.test(name));

  for (const filename of vietnameseLessonFiles) {
    const lessonContext = vm.createContext({ window: {} });
    const source = await readFile(join(vietnameseDir, filename), "utf8");
    vm.runInContext(source, lessonContext, { filename: "tieng-viet-lop-1/" + filename });

    const lesson = lessonContext.window.TV1_LESSON;
    if (!lesson || lesson.ttsDisabled === true) continue;

    const texts = new Set();
    const add = (value) => {
      if (typeof value === "string" && value.trim()) texts.add(value.trim());
    };

    Object.values(lesson.audio || {}).forEach(add);
    (lesson.ttsTexts || []).forEach(add);
    (lesson.modelWords || []).forEach((item) => add(item?.word));
    (lesson.soundAItems || []).forEach((item) => add(item?.audio));
    (lesson.soundCItems || []).forEach((item) => add(item?.audio));
    (lesson.sortItems || []).forEach((item) => add(item?.audio));
    (lesson.reading?.sentences || []).forEach(add);
    (lesson.reading?.questions || []).forEach((question) => {
      (question?.choices || []).forEach(add);
      add(question?.answer);
    });
    (lesson.writeTargets || []).forEach(add);

    for (const text of texts) {
      const language = "vi-VN";
      const voice = "coral";
      const hash = ttsHash(text, language, voice);
      const existing = entries[hash];
      if (existing) {
        if (!existing.lessonIds.includes(lesson.id)) existing.lessonIds.push(lesson.id);
        if (!existing.kinds.includes("vietnamese-grade1")) existing.kinds.push("vietnamese-grade1");
        continue;
      }
      entries[hash] = {
        text,
        language,
        voice,
        lessonIds: [lesson.id],
        kinds: ["vietnamese-grade1"]
      };
    }
  }
}

// Register English pronunciation for every one of the 400 Level 1 textbook entries.
{
  const bookWindow={};
  const bookContext=vm.createContext({window:bookWindow});
  for(const file of ["book-2100-data.js","book-2100-steps-03-06.js","book-2100-steps-07-12.js","book-2100-steps-13-18.js","book-2100-steps-19-23.js","book-2100-steps-24-29.js","book-2100-steps-30-33.js","book-2100-collocations-core.js","book-2100-collocations-001-073.js","book-2100-collocations-074-134.js","book-2100-collocations-135-194.js","book-2100-collocations-195-254.js","book-2100-collocations-255-316.js","book-2100-collocations-317-376.js","book-2100-collocations-377-400.js"]){
    vm.runInContext(await readFile(join(root,file),"utf8"),bookContext,{filename:file});
  }
  const steps=bookWindow.BOOK_2100_DATA?.steps||[];
  const flat=steps.flatMap(step=>step.entries);
  if(steps.length!==33 || flat.length!==400 || flat.some((item,i)=>item.n!==i+1)){
    throw new Error("2100 book requires 33 consecutive STEPs with exactly 400 numbered entries.");
  }
  for(const step of steps){
    // A single MP3 for all sentences in the current STEP is essential for
    // iPhone background/lock-screen listening: a JS playlist stalls when
    // Safari suspends timers between individual sentences.
    const wholeStep=step.entries.map(item=>String(item.sentence||"").trim())
      .filter(Boolean).join(" ");
    if(!wholeStep)throw new Error("Empty sentence passage for Book 2100 STEP "+step.id);
    addManifestAudio(wholeStep,"book-step-sentences-loop","book-2100-step-"+step.id);
    for(const item of step.entries){
      addManifestAudio(item.en,"book-word","book-2100-step-"+step.id);
      if(item.wordAudio && item.wordAudio!==item.en) addManifestAudio(item.wordAudio,"book-word-alternate","book-2100-step-"+step.id);
      addManifestAudio(item.sentence,"book-sentence","book-2100-step-"+step.id);
      for(const [text] of item.extra){addManifestAudio(text,"book-collocation","book-2100-step-"+step.id);}
    }
  }
}


// The user's original 80 English patterns: ONE sourced example per pattern
// in the FIRST round. The same English text feeds both the listening UI and
// the backend TTS allow-list, so full-loop iOS MP3s cannot mismatch.
{
  const context=vm.createContext({window:{}});
  vm.runInContext(await readFile(join(root,"pattern-80-round1-data.js"),"utf8"),
    context,{filename:"pattern-80-round1-data.js"});
  const records=context.window.PATTERN80_ROUND1?.items||[];
  if(records.length!==80||records.some((item,index)=>
    item.n!==index+1||!item.en?.trim()||!item.vi?.trim()||!item.pattern?.trim()))
    throw new Error("The first 80-pattern listening round must cover exactly 80 numbered original structures.");
  const groups=[{id:"all",from:1,to:80},
    {id:"1",from:1,to:20},{id:"21",from:21,to:40},
    {id:"41",from:41,to:60},{id:"61",from:61,to:80}];
  for(const group of groups){
    const text=records.filter(item=>item.n>=group.from&&item.n<=group.to)
      .map(item=>item.en.trim()).join(" ");
    if(!text)throw new Error("Empty 80-pattern listening group "+group.id);
    addManifestAudio(text,"patterns-80-round1-background-loop",
      "patterns-80-round1-"+group.id);
  }
}


// Each of the 8 study-book pages (10 patterns per page) uses the same
// complete native MP3/lock-screen player as Book 2100. These 8 exact
// page passages are separate from the full 80 / groups-of-20 listening
// library to avoid speech text / TTS hash mismatches.
{
  const c=vm.createContext({window:{}});
  vm.runInContext(await readFile(join(root,"pattern-80-round1-data.js"),"utf8"),c);
  const all=c.window.PATTERN80_ROUND1?.items||[];
  if(all.length!==80)throw Error("Need exactly 80 original pattern examples.");
  for(let page=1;page<=8;page++){
    const group=all.slice((page-1)*10,page*10);
    const content=group.map(item=>item.en.trim()).join(" ");
    if(group.length!==10||!content)throw Error("Invalid 80-pattern page "+page);
    addManifestAudio(content,"patterns-80-round1-study-page","patterns-80-page-"+page);
  }
}

// Register precisely the published 120-day text, including complete native
// MP3 passages for background listening and individual sentences/chunks.
{
  const c=vm.createContext({window:{}});
  vm.runInContext(await readFile(join(root,"daily-reading-120-data.js"),"utf8"),c);
  const data=c.window.DAILY_READING_120;
  if(data.topics.length!==120||data.topics.some((t,i)=>t.day!==i+1))
    throw new Error("120-day curriculum has invalid day numbering");
  if(data.lessons.length!==120||data.lessons.some((l,i)=>l.day!==i+1))throw Error("All 120 lessons must be authored in sequence");
  if(data.words.length!==2100||new Set(data.words.map(w=>w.id)).size!==2100)throw Error("Missing source vocabulary IDs");
  const knownPatterns=new Set(data.lessons.flatMap(l=>l.focus.map(p=>p[0])));
  if(knownPatterns.size!==80||Array.from({length:80},(_,i)=>i+1).some(i=>!knownPatterns.has(i)))throw Error("Missing source pattern IDs");
  for(const w of data.words){
    addManifestAudio(w.en,"daily-reading-120-vocabulary","daily-reading-120-day-"+w.day);
    addManifestAudio(w.example,"daily-reading-120-vocabulary-example","daily-reading-120-day-"+w.day);
  }
  for(const lesson of data.lessons){
    const id="daily-reading-120-day-"+lesson.day;
    const passage=lesson.pairs.map(p=>p[0]).join(" ");
    addManifestAudio(passage,"daily-reading-120-background-loop",id);
    for(const [en] of lesson.pairs) addManifestAudio(en,"daily-reading-120-sentence",id);
    for(const [en] of lesson.chunks) addManifestAudio(en,"daily-reading-120-chunk",id);
    for(const p of lesson.focus){
      addManifestAudio(p[3],"daily-reading-120-example",id);
      addManifestAudio(p[4],"daily-reading-120-variation",id);
    }
    for(const q of lesson.questions) addManifestAudio(q[1],"daily-reading-120-answer",id);
  }
}

const ttsManifest = {
  version: 1,
  modelIdentity: TTS_MODEL_ID,
  profile: TTS_PROFILE,
  masterPace: TTS_MASTER_PACE,
  generatedAt: new Date().toISOString(),
  count: Object.keys(entries).length,
  entries
};

await writeFile(join(dist, "tts-manifest.json"), JSON.stringify(ttsManifest), "utf8");
await writeFile(join(dist, ".nojekyll"), "", "utf8");

console.log("Built static site:", dist);
console.log("Runtime files:", uniqueFiles.length);
console.log("Cloud TTS allow-list sentences + phrases + words:", ttsManifest.count);
console.log("Audio delivery: Supabase Storage + per-device Cache Storage");
