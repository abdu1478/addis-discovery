import type { BadgeTone } from "@/components/ui/Badge";
import type { IconName } from "@/components/ui/Icon";
import type { Tone } from "@/components/ui/tone";

export interface QuickLink {
  label: string;
  href: string;
}

export interface HeroHighlight {
  icon: IconName;
  label: string;
}

export interface ValueProp {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  tone: Tone;
}

export interface ProcessStep {
  number: number;
  icon: IconName;
  title: string;
  description: string;
  tone: Tone;
}

export interface Neighborhood {
  slug: string;
  name: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OrganizerPreviewRow {
  title: string;
  status: string;
  statusTone: BadgeTone;
  detail: string;
}
