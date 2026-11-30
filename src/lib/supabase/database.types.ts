/**
 * TypeScript database schema types aligned with the live Supabase project
 * `uyobwoszkzrlsahrtiio` (`public.reservations`).
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type CafeLocationId = "tumakuru" | "mysuru";

export type Database = {
  public: {
    Tables: {
      reservations: {
        Row: {
          id: string;
          reservation_id: string;
          location_id: CafeLocationId;
          reservation_date: string;
          preferred_time: string;
          number_of_guests: number;
          customer_name: string;
          mobile_number: string;
          email_address: string | null;
          special_requests: string | null;
          booking_status: BookingStatus;
          idempotency_key: string;
          payload_hash: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          reservation_id: string;
          location_id: CafeLocationId;
          reservation_date: string;
          preferred_time: string;
          number_of_guests: number;
          customer_name: string;
          mobile_number: string;
          email_address?: string | null;
          special_requests?: string | null;
          booking_status?: BookingStatus;
          idempotency_key: string;
          payload_hash: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          reservation_id?: string;
          location_id?: CafeLocationId;
          reservation_date?: string;
          preferred_time?: string;
          number_of_guests?: number;
          customer_name?: string;
          mobile_number?: string;
          email_address?: string | null;
          special_requests?: string | null;
          booking_status?: BookingStatus;
          idempotency_key?: string;
          payload_hash?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type ReservationRow = Database["public"]["Tables"]["reservations"]["Row"];
export type ReservationInsert =
  Database["public"]["Tables"]["reservations"]["Insert"];
export type ReservationUpdate =
  Database["public"]["Tables"]["reservations"]["Update"];
