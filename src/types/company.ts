export interface CompanyProfileData {
  id: number;
  companyName: string;
  tagline: string | null;
  foundedYear: number | null;
  history: string;
  vision: string;
  mission: string[];
  coreValues: string[];
  address: string;
  phone: string;
  whatsapp: string | null;
  secondaryWhatsapp: string | null;
  email: string;
  tokopediaUrl: string | null;
  operatingHours: string;
  mapsEmbedUrl: string | null;
}

export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  shortSummary: string;
  fullDescription: string;
  benefits: string[];
  workflowSteps: string[];
  coverImageUrl: string | null;
  ctaLabel: string;
  displayOrder: number;
  status: string;
}

export interface NewsArticleItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string | null;
  readingTimeMinutes: number;
  publishedAt: string | null;
  categoryName: string | null;
}