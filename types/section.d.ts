import type { StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";

export type ImageSource = string | StaticImageData;

export type HeroSkill = {
  label: string;
  className: string;
};

export type HeroData = {
  name: string;
  nameLines: string[];
  description: string;
  hireLabel: string;
  resumeLabel: string;
  resumeHref: string;
  skills: HeroSkill[];
};

export type AccordionItem = {
  id: number;
  number: string;
  title: string;
  badgeBg: string;
  content: string;
};

export type CareerItem = {
  id: number;
  role: string;
  company: string;
  startYear: string;
  endYear: string;
  logo: ImageSource;
  experienceLetterImage?: ImageSource;
  experienceLetterLabel?: string;
  experienceLetterLink?: string;
};

export type EducationItem = {
  id: number;
  qualification: string;
  fieldOfStudy?: string;
  institution?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  activitiesAndSocieties?: string;
  description?: string;
  logo?: ImageSource;
  institutionUrl?: string;
  skills?: string[];
  media?: { title: string; url: string }[];
};

export type CertificationItem = {
  id: number;
  name: string;
  issuingOrganization: string;
  certificateImage?: ImageSource;
  issuingOrganizationLogo?: ImageSource;
  issueDate?: string;
  expirationDate?: string;
  doesNotExpire?: boolean;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
};

export type ProjectTag = {
  label: string;
  bgColor: string;
  textColor: string;
};

export type FeaturedProject = {
  id: number;
  title: string;
  category: string;
  year: string;
  image: ImageSource;
  cardBg?: string;
  tags: ProjectTag[];
  link?: string;
};

export type OtherProject = {
  id: number;
  title: string;
  image: ImageSource;
  link?: string;
};

export type SocialLink = {
  id: number;
  name: string;
  url: string;
  bgColor: string;
  icon: ReactNode;
};

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export type TestimonialCardProps = {
  item: Testimonial;
};

export type TestimonialDragEndHandler = (
  event: MouseEvent | TouchEvent | PointerEvent,
  info: { offset: { x: number } },
) => void;

export type SlideButtonProps = {
  text: string;
  bgColor: string;
  textColor: string;
  arrowColor: string;
  arrowBg: string;
  type?: "button" | "submit" | "reset";
  href?: string;
  download?: boolean | string;
};

export type HeadingsProps = {
  batch: string;
  heading: string;
  description: string;
};

export type DottedBackgroundProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  invert?: boolean;
};

export type RollingTextProps = {
  text: string;
  shouldReduceMotion: boolean;
};

export type FooterChip = {
  label: string;
  bg: string;
  text: string;
};

export type FooterSocialLink = {
  name: string;
  href: string;
  icon: ReactNode;
};