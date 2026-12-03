import data from "@/data/speakers.json";

export type Speaker = {
  first: string;
  last: string;
  name: string;
  institution: string;
  /** One country, or several (paired index-by-index with `iso`). */
  country: string | string[];
  iso: string | string[];
  talk_title: string;
  talk_confirmed: boolean;
  photo: string | null;
  confirmed: boolean;
};

export const speakers = data as Speaker[];

export function getConfirmedSpeakers(): Speaker[] {
  return speakers.filter((s) => s.confirmed);
}
