export interface Dictionary {
  meta: {
    siteName: string;
    defaultDescription: string;
  };
  nav: {
    home: string;
    work: string;
    notes: string;
    about: string;
    contact: string;
    cv: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
  };
  home: {
    manifestoTitle: string;
    featuredNoteTitle: string;
    contactTitle: string;
    readNote: string;
  };
  work: {
    title: string;
    indexTitle: string;
    allProjects: string;
    nextProject: string;
    relatedNote: string;
    categoryLabel: string;
    yearLabel: string;
    statement: string;
    process: string;
    development: string;
    outcome: string;
    reflection: string;
  };
  notes: {
    title: string;
    indexTitle: string;
    allNotes: string;
    backToNotes: string;
  };
  about: {
    title: string;
    manifesto: string;
    biography: string;
    interests: string;
    method: string;
    cv: string;
  };
  contact: {
    title: string;
    email: string;
    linkedin: string;
    cv: string;
  };
  cv: {
    title: string;
    download: string;
    unavailable: string;
  };
  footer: {
    rights: string;
  };
  categories: {
    housing: string;
    pavilion: string;
    installation: string;
    archive: string;
    studio: string;
  };
  noteTypes: {
    reflection: string;
    sketchbook: string;
    reference: string;
    annotatedImage: string;
    fragment: string;
  };
  imageCategories: {
    plans: string;
    sections: string;
    diagrams: string;
    models: string;
    sketches: string;
    photographs: string;
    renders: string;
    collages: string;
  };
  languages: {
    pt: string;
    en: string;
    es: string;
  };
}
