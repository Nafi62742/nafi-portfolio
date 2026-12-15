// ─── Shared Portfolio Domain Models ──────────────────────────────────────────

export interface SkillCategory {
  key:    string;     // i18n key for label, e.g. 'cat_languages'
  icon:   string;     // FontAwesome icon class
  skills: string[];
}

export interface Skill {
  name:  string;
  level: number;  // 0–100
}

export interface Experience {
  company:   string;
  location:  string;
  role:      string;
  type:      'fulltime' | 'internship' | 'contract';
  startDate: string;
  endDate:   string | null;  // null = Present
  icon:      string;
  bullets:   string[];
  tech:      string[];
}

export interface Project {
  name:             string;
  description:      string;
  longDescription?: string;
  highlights:       string;
  tech:             string[];
  icon:             string;
  /** Optional app logo image; shown instead of `icon` in the card and detail header. */
  logo?:            string;
  color:            string;
  category:         'office' | 'personal';
  type:             string;
  link?:            string;
  github?:          string;
  youtube?:         string;
  playstore?:       string;
  appstore?:        string;
  screenshots?:     string[];
  additionalLinks?: { label: string; url: string; icon: string }[];
  shortRole?:       string;
  metric?:          string;
  metricLabel?:     string;
  collaboration?:   string;
  teamLead?:        string;
  coreDeveloper?:   string;
  coreDevelopers?:  string[];
  teamMembers?:     string[];
}

/** A figure reproduced from a paper, shown on the publication detail page. */
export interface PublicationFigure {
  src:     string;
  alt:     string;
  caption: string;
  width:   number;
  height:  number;
}

/** Licence under which a paper's figures are reused. */
export interface FigureLicense {
  label: string;
  url:   string;
}

export interface Publication {
  title:           string;
  venue:           string;
  year:            string;
  authors:         string;
  icon:            string;
  color:           string;
  abstract:        string;
  longDescription?: string;
  keywords?:       string[];
  doi?:            string;
  link?:           string;
  bibtex?:         string;
  figures?:        Array<PublicationFigure>;
  figureCredit?:   string;
  figureLicense?:  FigureLicense;
}

export interface Education {
  institution: string;
  location:    string;
  degree:      string;
  period:      string;
  gpa:         string;
  icon:        string;
  coursework:  string[];
}

export interface Leadership {
  role:         string;
  organization: string;
  period:       string;
  description:  string;
}

export interface ContactForm {
  name:    string;
  email:   string;
  message: string;
}

export interface RunMateSlide {
  id:          string;
  title:       string;
  subtitle:    string;
  image?:      string;
  badge:       string;
  accentColor: string;
  icon:        string;
  stats?:      Array<{ label: string; value: string }>;
}

export interface RunMateFeature {
  icon:        string;
  title:       string;
  description: string;
  category:    'runners' | 'races' | 'organizers' | 'tech';
  badge?:      string;
  tags?:       string[];
}

export interface RunMateData {
  appName:         string;
  tagline:         string;
  description:     string;
  collaboration?:   string;
  teamLead?:       string;
  coreDeveloper?:  string;
  coreDevelopers?: string[];
  teamMembers?:    string[];
  websiteUrl?:     string;
  playstoreUrl:    string;
  appstoreUrl:     string;
  webAdminUrl?:    string;
  techStack:       string[];
  metrics:         Array<{ value: string; label: string; icon: string }>;
  slides:          RunMateSlide[];
  features:        RunMateFeature[];
}


