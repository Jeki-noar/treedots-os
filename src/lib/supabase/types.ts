export type Division =
  | 'supply_chain' | 'sales_fmcg' | 'sales_fresh'
  | 'sales_principal' | 'sales_admin' | 'operations_wh'
  | 'operations_logistics' | 'finance_ap' | 'finance_ar'
  | 'finance_treasury' | 'finance_fpa' | 'company'

export type DocType = 'sop' | 'workflow' | 'kpi' | 'form' | 'policy' | 'handbook' | 'training'
export type DocStatus = 'active' | 'draft' | 'archived' | 'needs_review'

export interface Database {
  public: {
    Tables: {
      documents: {
        Row: {
          id: string; title: string; slug: string; content: string
          division: Division; doc_type: DocType; status: DocStatus
          version: string; owner_id: string; created_at: string; updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['documents']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['documents']['Insert']>
      }
      kpi_definitions: {
        Row: {
          id: string; name: string; abbreviation: string; definition: string
          formula: string; target: string; frequency: string; division: Division; created_at: string
        }
        Insert: Omit<Database['public']['Tables']['kpi_definitions']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['kpi_definitions']['Insert']>
      }
      bookmarks: {
        Row: { id: string; user_id: string; document_id: string; created_at: string }
        Insert: Omit<Database['public']['Tables']['bookmarks']['Row'], 'id' | 'created_at'>
        Update: never
      }
      announcements: {
        Row: {
          id: string; message: string; division: Division | null
          created_by: string; created_at: string; expires_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['announcements']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['announcements']['Insert']>
      }
    }
  }
}
