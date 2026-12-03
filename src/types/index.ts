export interface Job {
  id: string;
  title: string;
  slug: string;
  company_id: string | null;
  company_name: string;
  location: string;
  region: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_text: string | null;
  description: string;
  requirements: string | null;
  how_to_apply: string | null;
  original_url: string;
  application_email?: string | null;
  application_address?: string | null;
  source: string;
  category: string | null;
  is_featured: boolean;
  featured_until: string | null;
  status: "published" | "draft" | "expired";
  deadline: string | null;
  posted_at: string;
  created_at: string;
  updated_at: string;
  views: number;
  company?: {
    id: string;
    name: string;
    logo_url: string | null;
    verified: boolean;
  } | null;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  website: string | null;
  verified: boolean;
}
