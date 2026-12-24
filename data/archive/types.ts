export type Illustration = {
  src: string;
  alt: string;
  width: number;
  height: number;
};
export type Demo = { label: string; caption: string; source: string };
export type Feature = { name: string; description?: string; demos?: Demo[] };
export type Chapter = {
  id: string;
  title: string;
  lead: string;
  refs?: string[];
  sections: {
    heading: string;
    body: string;
    image?: Illustration;
    caption?: string;
  }[];
};
export interface ProjectContent {
  overview: string;
  background?: { heading: string; body: string }[];
  responsibilities: string[];
  images?: Illustration[];
  features: Feature[];
  chapters: Chapter[];
}
