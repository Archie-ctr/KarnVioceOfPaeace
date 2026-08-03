import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { NewsArticle, Program, ProgramSchedule, Podcast, Event, Department, Advertisement, Employee, InventoryItem, Donation } from '@/lib/types';

export function useNews() {
  const [items, setItems] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('news_articles').select('*').order('published_at', { ascending: false }).then(({ data }) => {
      setItems((data || []) as NewsArticle[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function usePrograms() {
  const [items, setItems] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('programs').select('*').order('title').then(({ data }) => {
      setItems((data || []) as Program[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useSchedule() {
  const [items, setItems] = useState<ProgramSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('program_schedule').select('*').order('start_time').then(({ data }) => {
      setItems((data || []) as ProgramSchedule[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function usePodcasts() {
  const [items, setItems] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('podcasts').select('*').order('published_at', { ascending: false }).then(({ data }) => {
      setItems((data || []) as Podcast[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useEvents() {
  const [items, setItems] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('events').select('*').order('event_date').then(({ data }) => {
      setItems((data || []) as Event[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useDepartments() {
  const [items, setItems] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('departments').select('*').order('name').then(({ data }) => {
      setItems((data || []) as Department[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useAdvertisements() {
  const [items, setItems] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('advertisements').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      setItems((data || []) as Advertisement[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useEmployees() {
  const [items, setItems] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('employees').select('*').order('name').then(({ data }) => {
      setItems((data || []) as Employee[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('inventory_items').select('*').order('name').then(({ data }) => {
      setItems((data || []) as InventoryItem[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}

export function useDonations() {
  const [items, setItems] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from('donations').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      setItems((data || []) as Donation[]);
      setLoading(false);
    });
  }, []);
  return { items, loading };
}
