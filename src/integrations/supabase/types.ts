export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      assistant_usage: {
        Row: {
          bucket: string
          created_at: string
          expires_at: string
          questions: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          expires_at: string
          questions?: number
          updated_at?: string
        }
        Update: {
          bucket?: string
          created_at?: string
          expires_at?: string
          questions?: number
          updated_at?: string
        }
        Relationships: []
      }
      clients_avis: {
        Row: {
          avis_en_cours: boolean
          avis_envoye_at: string | null
          created_at: string
          email: string
          id: string
          nom: string
          quote_id: string | null
        }
        ComputedFields: never
        Insert: {
          avis_en_cours?: boolean
          avis_envoye_at?: string | null
          created_at?: string
          email: string
          id?: string
          nom: string
          quote_id?: string | null
        }
        Update: {
          avis_en_cours?: boolean
          avis_envoye_at?: string | null
          created_at?: string
          email?: string
          id?: string
          nom?: string
          quote_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_avis_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: true
            referencedRelation: "contact_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      conseils: {
        Row: {
          contenu: NonNullable<Json>
          created_at: string
          description: string
          published_at: string | null
          slug: string
          statut: string
          titre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contenu?: NonNullable<Json>
          created_at?: string
          description?: string
          published_at?: string | null
          slug: string
          statut?: string
          titre: string
          updated_at?: string
        }
        Update: {
          contenu?: NonNullable<Json>
          created_at?: string
          description?: string
          published_at?: string | null
          slug?: string
          statut?: string
          titre?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          caracteristiques: Json | null
          created_at: string
          email: string
          estimation: Json | null
          id: string
          message: string
          nom: string
          photo_paths: string[]
          prestation_confirmee: string
          prestations: string[]
          telephone: string
        }
        ComputedFields: never
        Insert: {
          caracteristiques?: Json | null
          created_at?: string
          email: string
          estimation?: Json | null
          id: string
          message: string
          nom: string
          photo_paths?: string[]
          prestation_confirmee?: string
          prestations?: string[]
          telephone?: string
        }
        Update: {
          caracteristiques?: Json | null
          created_at?: string
          email?: string
          estimation?: Json | null
          id?: string
          message?: string
          nom?: string
          photo_paths?: string[]
          prestation_confirmee?: string
          prestations?: string[]
          telephone?: string
        }
        Relationships: []
      }
      estimation_settings: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          id: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          created_at?: string
          id?: boolean
          updated_at?: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          id?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      projets: {
        Row: {
          created_at: string | null
          description: string | null
          duree: string | null
          etapes: Json | null
          id: string
          img: string
          lieu: string
          media_details: NonNullable<Json>
          ordre: number | null
          photos: string[]
          prestations: string[] | null
          resultat: string | null
          surface: string | null
          titre: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          duree?: string | null
          etapes?: Json | null
          id?: string
          img: string
          lieu?: string
          media_details?: NonNullable<Json>
          ordre?: number | null
          photos?: string[]
          prestations?: string[] | null
          resultat?: string | null
          surface?: string | null
          titre: string
          type?: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          duree?: string | null
          etapes?: Json | null
          id?: string
          img?: string
          lieu?: string
          media_details?: NonNullable<Json>
          ordre?: number | null
          photos?: string[]
          prestations?: string[] | null
          resultat?: string | null
          surface?: string | null
          titre?: string
          type?: string
        }
        Relationships: []
      }
      seo_pages: {
        Row: {
          created_at: string
          description: string
          noindex: boolean
          path: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          noindex?: boolean
          path: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          noindex?: boolean
          path?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_assistant_question: {
        Args: { _fingerprint: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      submit_quote: {
        Args: {
          _email: string
          _id: string
          _message: string
          _nom: string
          _prestation_confirmee: string
          _prestations: string[]
          _telephone: string
        }
        Returns: string
      }
      submit_quote_estimated: {
        Args: {
          _caracteristiques: Json
          _email: string
          _estimation: Json
          _id: string
          _message: string
          _nom: string
          _photo_paths: string[]
          _prestation_confirmee: string
          _prestations: string[]
          _telephone: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
