import type { PipelineStepConfig } from "./types";

export const PIPELINE_STEPS: PipelineStepConfig[] = [
  { id: 1, label: "Idea & Seed" },
  { id: 2, label: "Script Generation" },
  { id: 3, label: "Character Lock" },
  { id: 4, label: "Scene to Video" },
  { id: 5, label: "Voice & Audio" },
  { id: 6, label: "Final Assembly" },
];

export const PROCESSING_MESSAGES: Record<number, string> = {
  1: "Generating Script & Hooks...",
  2: "Extracting Character Traits...",
  3: "Rendering Video Frames... This may take a moment.",
  4: "Synthesizing Audio Tracks...",
  5: "Finalizing Assembly...",
};

export const DEFAULT_STORY_SEED =
  "A young hacker from Jaipur discovers an ancient Rajasthani artifact that lets him control neon-lit drones. He is chased by a shadow corporation. Ends with a massive cliffhanger as he drops the artifact.";

export const GENRES = [
  "Cyberpunk / Sci-Fi",
  "Fantasy Romance",
  "High School Drama",
  "Action Thriller",
] as const;

export const TARGET_LENGTHS = [
  "60 Seconds (1 Part)",
  "90 Seconds (Micro-Episode)",
  "180 Seconds (Extended)",
] as const;
