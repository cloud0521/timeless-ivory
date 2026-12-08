import type { RSVPConfig } from './rsvp';

export interface EventDetails {
  dateTime: string;
  timeLabel: string;
  venue: string;
  address: string;
  mapUrl: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  srcSet?: string;
  alt: string;
  caption?: string;
  focalPoint?: string;
  objectPosition?: string;
  aspectMode?: 'portrait' | 'landscape' | 'square';
  scale?: number;
}

export interface GiftOption {
  id: string;
  title: string;
  description: string;
  details?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EntourageMember {
  id: string;
  name: string;
  role: string;
}

export interface WeddingExperience {
  identity: {
    slug: string;
    coupleNames: string;
    shortNames: string;
    weddingDate: string;
  };
  branding: {
    signature: string;
  };
  opening: {
    verse: string;
    citation: string;
    musicSrc?: string;
    familyLine: string;
    revealLine: string;
  };
  assets: {
    heroNoBorder: string;
    leaves: {
      leaves1: string;
    };
    underline: {
      underline1: string;
    };
    page1and: string;
  };
  copy: {
    coverKicker: string;
    story?: {
      kicker: string;
      heading: string;
      text: string;
      photoAlt?: string;
      quote?: string;
    };
    promise?: {
      text: string;
    };
    attireNote: string;
    guestGuide: {
      eyebrow: string;
      title: string;
      intro: string;
    };
    closingLine: string;
  };
  schedule: {
    ceremony: EventDetails;
    reception: EventDetails;
    dressCode: {
      name: string;
      description: string;
    };
  };
  gallery: GalleryItem[];
  entourage?: EntourageMember[];
  gifts?: GiftOption[];
  rsvp: RSVPConfig;
  faqs?: FAQItem[];
}
