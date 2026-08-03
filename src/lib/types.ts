export interface Department {
  id: string;
  name: string;
  description?: string;
  head_name?: string;
  employee_count: number;
  created_at: string;
}

export interface Employee {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: string;
  department_id?: string;
  department_name?: string;
  hire_date?: string;
  salary?: number;
  status: 'active' | 'inactive' | 'on_leave';
  avatar_url?: string;
  bio?: string;
  created_at: string;
}

export interface Program {
  id: string;
  title: string;
  description?: string;
  category?: string;
  presenter_id?: string;
  presenter_name?: string;
  duration_minutes: number;
  is_live: boolean;
  status: 'active' | 'inactive';
  image_url?: string;
  created_at: string;
}

export interface ProgramSchedule {
  id: string;
  program_id?: string;
  program_title?: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  presenter_name?: string;
  is_recurring: boolean;
  specific_date?: string;
  created_at: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug?: string;
  content?: string;
  excerpt?: string;
  category?: string;
  author_name?: string;
  author_id?: string;
  status: 'draft' | 'published' | 'archived';
  is_featured: boolean;
  is_breaking: boolean;
  image_url?: string;
  video_url?: string;
  views: number;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Podcast {
  id: string;
  title: string;
  description?: string;
  category?: string;
  presenter_name?: string;
  audio_url?: string;
  duration_seconds?: number;
  episode_number?: number;
  season_number: number;
  downloads: number;
  status: 'draft' | 'published';
  image_url?: string;
  video_url?: string;
  published_at: string;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  event_date: string;
  event_time?: string;
  location?: string;
  category?: string;
  image_url?: string;
  is_free: boolean;
  ticket_price?: number;
  max_attendees?: number;
  registered_count: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  created_at: string;
}

export interface Advertisement {
  id: string;
  client_name: string;
  campaign_name: string;
  type?: string;
  start_date?: string;
  end_date?: string;
  amount?: number;
  status: 'active' | 'pending' | 'completed' | 'cancelled';
  contact_name?: string;
  contact_phone?: string;
  notes?: string;
  created_at: string;
}

export interface Donation {
  id: string;
  donor_name: string;
  donor_email?: string;
  donor_phone?: string;
  amount: number;
  purpose?: string;
  payment_method?: string;
  status: 'pending' | 'completed' | 'failed';
  message?: string;
  is_anonymous: boolean;
  created_at: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category?: string;
  serial_number?: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor' | 'needs_repair';
  location?: string;
  purchase_date?: string;
  purchase_price?: number;
  supplier?: string;
  notes?: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  action: string;
  module?: string;
  description?: string;
  performed_by?: string;
  created_at: string;
}
