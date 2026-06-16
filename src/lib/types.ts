export type PipelineStep = 1 | 2 | 3 | 4 | 5 | 6;

export type StepStatus = "pending" | "active" | "completed";

export interface PipelineStepConfig {
  id: PipelineStep;
  label: string;
}

export interface DetectedCharacter {
  name: string;
  role: "Main" | "Extra";
}

export interface SceneCard {
  id: string;
  label: string;
  description: string;
  accent?: "primary" | "danger";
}

export interface AudioTrack {
  id: string;
  label: string;
  icon: "mic" | "bolt" | "headphones";
  badge: string;
  color: "primary" | "gray" | "accent";
  waveform: number[];
  gapBefore?: number;
  highlight?: boolean;
}
