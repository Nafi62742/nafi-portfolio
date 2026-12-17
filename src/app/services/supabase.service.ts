import { Injectable, signal } from '@angular/core';

import { environment } from '@env/environment';

/** Payload saved to the Supabase `research_inquiries` table. */
export interface SupabaseInquiryPayload {
  name:          string;
  email:         string;
  organization?: string;
  topic?:        string;
  message:       string;
}

/**
 * Lightweight Supabase PostgREST client using native fetch (zero external bundle overhead).
 * Gracefully degrades to no-op / local fallback when Supabase keys are not configured.
 */
@Injectable({ providedIn: 'root' })
export class SupabaseService {
  /** Tracks whether the last remote sync succeeded from Supabase. */
  public readonly connected = signal<boolean>(false);

  /**
   * Returns true when both Supabase project URL and public anon key are configured.
   *
   * @returns Whether Supabase integration is active
   */
  public get isConfigured(): boolean {
    return Boolean(environment.supabaseUrl.trim() && environment.supabaseAnonKey.trim());
  }

  /**
   * Fetches a JSONB portfolio document from `portfolio_documents` by row ID.
   * Returns null if Supabase is not configured or unreachable.
   *
   * @param rowId - Primary key of the document row (default: 'main')
   * @returns Parsed JSON document or null on fallback
   */
  public async fetchPortfolioDocument<T>(rowId: string = 'main'): Promise<T | null> {
    if (!this.isConfigured) {
      return null;
    }

    const base: string = environment.supabaseUrl.replace(/\/+$/, '');
    const url: string = `${base}/rest/v1/${encodeURIComponent(environment.portfolioTable)}?id=eq.${encodeURIComponent(rowId)}&select=data`;

    try {
      const response: Response = await fetch(url, {
        headers: {
          apikey: environment.supabaseAnonKey,
          Authorization: `Bearer ${environment.supabaseAnonKey}`
        }
      });

      if (!response.ok) {
        return null;
      }

      const rows: Array<{ data: T }> = (await response.json()) as Array<{ data: T }>;
      if (rows.length > 0 && rows[0].data) {
        this.connected.set(true);
        return rows[0].data;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Inserts a contact or research inquiry into the Supabase `research_inquiries` table.
   *
   * @param payload - Sender name, email, optional organization/topic, and message
   * @returns True if the row was stored in Supabase
   */
  public async submitInquiry(payload: SupabaseInquiryPayload): Promise<boolean> {
    if (!this.isConfigured) {
      return false;
    }

    const base: string = environment.supabaseUrl.replace(/\/+$/, '');
    const url: string = `${base}/rest/v1/${encodeURIComponent(environment.inquiriesTable)}`;

    try {
      const response: Response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: environment.supabaseAnonKey,
          Authorization: `Bearer ${environment.supabaseAnonKey}`,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          name: payload.name.trim(),
          email: payload.email.trim(),
          organization: (payload.organization ?? '').trim(),
          topic: (payload.topic ?? 'Portfolio Contact').trim(),
          message: payload.message.trim()
        })
      });

      if (response.ok) {
        this.connected.set(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  /**
   * Records a lightweight, privacy-friendly interaction event (e.g., BibTeX copy or paper click).
   * Silently skips when Supabase is not configured.
   *
   * @param eventType - Short event category (e.g. 'bibtex_copy', 'paper_view')
   * @param target - Label of the interacted item
   */
  public trackEvent(eventType: string, target: string): void {
    if (!this.isConfigured) {
      return;
    }

    const base: string = environment.supabaseUrl.replace(/\/+$/, '');
    const url: string = `${base}/rest/v1/${encodeURIComponent(environment.analyticsTable)}`;

    let tz: string;
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch {
      tz = '';
    }
    const enrichedTarget: string = tz ? `${target} [${tz}]` : target;

    void fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: environment.supabaseAnonKey,
        Authorization: `Bearer ${environment.supabaseAnonKey}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        event_type: eventType,
        target: enrichedTarget
      })
    }).catch(() => undefined);
  }
}
