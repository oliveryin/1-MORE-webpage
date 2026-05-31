export type Course = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  level: string;
  idealFor: string[];
  focus: string[];
  image: string;
};

export type Coach = {
  name: string;
  title: string;
  specialty: string[];
  bio: string;
  image: string;
};

export type EventItem = {
  slug: string;
  title: string;
  type: string;
  date: string;
  summary: string;
  highlights: string[];
  image: string;
};

export type NavItem = {
  label: string;
  href: string;
};
