# AnyMe Studio

AnyMe AI anime story generation demo — a Next.js prototype showcasing the full production pipeline for creating vertical-format micro-dramas.

## Overview

This is a **demo/model** of AnyMe AI showing how the story-to-video pipeline will work. It is not the fully working product yet.

The studio simulates a 6-step production pipeline:

1. **Concept Input** — Define genre, target length, and story seed
2. **AI Script Generation** — LLM structures the seed into a vertical-format micro-drama with cliffhanger logic
3. **Character Lock** — Creates persistent reference sheets for consistent character appearance
4. **Scene-to-Video Generation** — Converts script text into animated vertical scenes
5. **Voice & Audio** — AI layers voice acting, background score, and sound effects
6. **Final Assembly** — Ready-to-publish video for the AnyMe app

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Lucide React (icons)
- React 19

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the demo.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── studio/
│       ├── AnyMeStudio.tsx
│       ├── DemoDisclaimer.tsx
│       ├── PipelineSidebar.tsx
│       ├── ProcessingOverlay.tsx
│       ├── StepActions.tsx
│       └── steps/
│           ├── Step1ConceptInput.tsx
│           ├── Step2ScriptGeneration.tsx
│           ├── Step3CharacterLock.tsx
│           ├── Step4SceneToVideo.tsx
│           ├── Step5VoiceAudio.tsx
│           └── Step6FinalAssembly.tsx
└── lib/
    ├── constants.ts
    └── types.ts
```

## Features

- Fully responsive (desktop + mobile)
- Step-by-step interactive demo
- Predefined scenes and characters for consistent demo experience
- Processing overlays with fake AI pipeline timing
- Character detection and script preview
- Mobile-optimized action buttons

## Demo Mode

All steps use predefined content. The story seed you type in Step 1 affects the narration preview in Step 2, but scenes remain consistent for demo purposes.

## License

Proprietary — AnyMe AI

## Author

Vijayy-ai
