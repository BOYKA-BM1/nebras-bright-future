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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      academic_years: {
        Row: {
          created_at: string
          end_date: string | null
          id: string
          is_active: boolean
          name: string
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date?: string | null
          id?: string
          is_active?: boolean
          name: string
          start_date?: string | null
        }
        Update: {
          created_at?: string
          end_date?: string | null
          id?: string
          is_active?: boolean
          name?: string
          start_date?: string | null
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_submissions: {
        Row: {
          assignment_id: string
          feedback: string | null
          file_url: string | null
          graded_at: string | null
          graded_by: string | null
          id: string
          note: string | null
          score: number | null
          status: string
          student_id: string
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          feedback?: string | null
          file_url?: string | null
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          note?: string | null
          score?: number | null
          status?: string
          student_id: string
          submitted_at?: string
        }
        Update: {
          assignment_id?: string
          feedback?: string | null
          file_url?: string | null
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          note?: string | null
          score?: number | null
          status?: string
          student_id?: string
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_submissions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          answer_key_text: string | null
          answer_key_url: string | null
          course_id: string
          created_at: string
          created_by: string | null
          description: string | null
          due_at: string | null
          file_url: string | null
          id: string
          kind: string
          lesson_id: string | null
          max_score: number
          status: string
          target_student_ids: string[] | null
          title: string
          unlock_after_lesson: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_key_text?: string | null
          answer_key_url?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          file_url?: string | null
          id?: string
          kind?: string
          lesson_id?: string | null
          max_score?: number
          status?: string
          target_student_ids?: string[] | null
          title?: string
          unlock_after_lesson?: boolean
          updated_at?: string
        }
        Update: {
          answer_key_text?: string | null
          answer_key_url?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          file_url?: string | null
          id?: string
          kind?: string
          lesson_id?: string | null
          max_score?: number
          status?: string
          target_student_ids?: string[] | null
          title?: string
          unlock_after_lesson?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          entity: string | null
          id: string
          ip: string | null
          metadata: NonNullable<Json>
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity?: string | null
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity?: string | null
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      baccalaureate_tracks: {
        Row: {
          active: boolean
          applicable_grades: string[]
          code: string
          created_at: string
          id: string
          name_ar: string
          name_en: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          applicable_grades?: string[]
          code: string
          created_at?: string
          id?: string
          name_ar: string
          name_en: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          applicable_grades?: string[]
          code?: string
          created_at?: string
          id?: string
          name_ar?: string
          name_en?: string
          sort_order?: number
        }
        Relationships: []
      }
      banned_emails: {
        Row: {
          created_at: string
          email: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          reason?: string | null
        }
        Relationships: []
      }
      bookings: {
        Row: {
          course_id: string | null
          course_title: string
          created_at: string
          id: string
          price: number
          status: string
          teacher_name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id?: string | null
          course_title: string
          created_at?: string
          id?: string
          price?: number
          status?: string
          teacher_name?: string | null
          user_id: string
        }
        Update: {
          course_id?: string | null
          course_title?: string
          created_at?: string
          id?: string
          price?: number
          status?: string
          teacher_name?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      bookmarks: {
        Row: {
          created_at: string
          id: string
          target_id: string
          target_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          target_id: string
          target_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          target_id?: string
          target_type?: string
          user_id?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          certificate_number: string
          course_id: string
          id: string
          issued_at: string
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_number: string
          course_id: string
          id?: string
          issued_at?: string
          status?: string
          student_id: string
        }
        Update: {
          certificate_number?: string
          course_id?: string
          id?: string
          issued_at?: string
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      class_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          room: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          room: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          room?: string
          user_id?: string
        }
        Relationships: []
      }
      content_protection_events: {
        Row: {
          admin_note: string | null
          confidence: string
          course_id: string | null
          created_at: string
          detection_method: string
          event_type: string
          id: string
          lesson_id: string | null
          platform: string | null
          review_status: string
          session_note: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          admin_note?: string | null
          confidence?: string
          course_id?: string | null
          created_at?: string
          detection_method?: string
          event_type: string
          id?: string
          lesson_id?: string | null
          platform?: string | null
          review_status?: string
          session_note?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          admin_note?: string | null
          confidence?: string
          course_id?: string | null
          created_at?: string
          detection_method?: string
          event_type?: string
          id?: string
          lesson_id?: string | null
          platform?: string | null
          review_status?: string
          session_note?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_protection_events_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          code: string
          course_id: string | null
          created_at: string
          discount_amount: number | null
          discount_percent: number | null
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          teacher_id: string | null
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          course_id?: string | null
          created_at?: string
          discount_amount?: number | null
          discount_percent?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          teacher_id?: string | null
          updated_at?: string
          used_count?: number
        }
        Update: {
          code?: string
          course_id?: string | null
          created_at?: string
          discount_amount?: number | null
          discount_percent?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          teacher_id?: string | null
          updated_at?: string
          used_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "coupons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coupons_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          academic_year_id: string | null
          baccalaureate_track_id: string | null
          badge: string | null
          created_at: string
          description: string | null
          education_system_id: string | null
          grade: string | null
          hours: number
          id: string
          image_url: string | null
          is_published: boolean
          lessons_count: number
          live_sessions: number
          old_price: number | null
          price: number
          sort_order: number
          stage_id: string | null
          subject: string | null
          subject_id: string | null
          teacher_id: string | null
          title: string
          track: string
          type: string
          updated_at: string
          videos_count: number
        }
        ComputedFields: never
        Insert: {
          academic_year_id?: string | null
          baccalaureate_track_id?: string | null
          badge?: string | null
          created_at?: string
          description?: string | null
          education_system_id?: string | null
          grade?: string | null
          hours?: number
          id?: string
          image_url?: string | null
          is_published?: boolean
          lessons_count?: number
          live_sessions?: number
          old_price?: number | null
          price?: number
          sort_order?: number
          stage_id?: string | null
          subject?: string | null
          subject_id?: string | null
          teacher_id?: string | null
          title: string
          track?: string
          type?: string
          updated_at?: string
          videos_count?: number
        }
        Update: {
          academic_year_id?: string | null
          baccalaureate_track_id?: string | null
          badge?: string | null
          created_at?: string
          description?: string | null
          education_system_id?: string | null
          grade?: string | null
          hours?: number
          id?: string
          image_url?: string | null
          is_published?: boolean
          lessons_count?: number
          live_sessions?: number
          old_price?: number | null
          price?: number
          sort_order?: number
          stage_id?: string | null
          subject?: string | null
          subject_id?: string | null
          teacher_id?: string | null
          title?: string
          track?: string
          type?: string
          updated_at?: string
          videos_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "courses_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_baccalaureate_track_id_fkey"
            columns: ["baccalaureate_track_id"]
            isOneToOne: false
            referencedRelation: "baccalaureate_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_education_system_id_fkey"
            columns: ["education_system_id"]
            isOneToOne: false
            referencedRelation: "education_systems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
        ]
      }
      education_systems: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name_ar: string
          name_en: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name_ar: string
          name_en: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          code: string | null
          course_id: string
          created_at: string
          enrolled_at: string
          expires_at: string | null
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          course_id: string
          created_at?: string
          enrolled_at?: string
          expires_at?: string | null
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          code?: string | null
          course_id?: string
          created_at?: string
          enrolled_at?: string
          expires_at?: string | null
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          course_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      files: {
        Row: {
          context: string
          created_at: string
          id: string
          mime_type: string | null
          original_filename: string
          owner_id: string
          related_id: string | null
          size_bytes: number | null
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          context?: string
          created_at?: string
          id?: string
          mime_type?: string | null
          original_filename: string
          owner_id: string
          related_id?: string | null
          size_bytes?: number | null
          storage_path: string
        }
        Update: {
          context?: string
          created_at?: string
          id?: string
          mime_type?: string | null
          original_filename?: string
          owner_id?: string
          related_id?: string | null
          size_bytes?: number | null
          storage_path?: string
        }
        Relationships: []
      }
      knowledge_docs: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          file_url: string | null
          grade: string | null
          id: string
          stage: string | null
          subject: string | null
          teacher_id: string | null
          teacher_name: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          created_by?: string | null
          file_url?: string | null
          grade?: string | null
          id?: string
          stage?: string | null
          subject?: string | null
          teacher_id?: string | null
          teacher_name?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          file_url?: string | null
          grade?: string | null
          id?: string
          stage?: string | null
          subject?: string | null
          teacher_id?: string | null
          teacher_name?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_docs_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_activity_log: {
        Row: {
          action: string
          actor: string | null
          created_at: string
          id: string
          lesson_id: string
          new_state: string | null
          previous_state: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          new_state?: string | null
          previous_state?: string | null
        }
        Update: {
          action?: string
          actor?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          new_state?: string | null
          previous_state?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lesson_activity_log_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_notes: {
        Row: {
          content: string
          course_id: string
          created_at: string
          id: string
          lesson_id: string
          position_seconds: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          course_id: string
          created_at?: string
          id?: string
          lesson_id: string
          position_seconds?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          course_id?: string
          created_at?: string
          id?: string
          lesson_id?: string
          position_seconds?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_notes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_notes_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          course_id: string
          created_at: string
          id: string
          last_position_seconds: number
          last_watched_at: string | null
          lesson_id: string
          play_count: number
          total_watched_seconds: number
          updated_at: string
          user_id: string
          watch_percent: number
          watched_seconds: number
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          course_id: string
          created_at?: string
          id?: string
          last_position_seconds?: number
          last_watched_at?: string | null
          lesson_id: string
          play_count?: number
          total_watched_seconds?: number
          updated_at?: string
          user_id: string
          watch_percent?: number
          watched_seconds?: number
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          course_id?: string
          created_at?: string
          id?: string
          last_position_seconds?: number
          last_watched_at?: string | null
          lesson_id?: string
          play_count?: number
          total_watched_seconds?: number
          updated_at?: string
          user_id?: string
          watch_percent?: number
          watched_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_video_versions: {
        Row: {
          created_at: string
          id: string
          lesson_id: string
          notes: string | null
          status: string
          uploader: string | null
          version_number: number
          video_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lesson_id: string
          notes?: string | null
          status?: string
          uploader?: string | null
          version_number: number
          video_url: string
        }
        Update: {
          created_at?: string
          id?: string
          lesson_id?: string
          notes?: string | null
          status?: string
          uploader?: string | null
          version_number?: number
          video_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_video_versions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          claimed_at: string | null
          course_id: string
          created_at: string
          description: string | null
          duration_minutes: number
          editor_id: string | null
          id: string
          is_free: boolean
          is_published: boolean
          pdf_files: NonNullable<Json>
          pdf_url: string | null
          review_notes: string | null
          review_status: string
          section_id: string | null
          sort_order: number
          submitted_for_review_at: string | null
          title: string
          transcript: string | null
          updated_at: string
          video_id: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          course_id: string
          created_at?: string
          description?: string | null
          duration_minutes?: number
          editor_id?: string | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          pdf_files?: NonNullable<Json>
          pdf_url?: string | null
          review_notes?: string | null
          review_status?: string
          section_id?: string | null
          sort_order?: number
          submitted_for_review_at?: string | null
          title: string
          transcript?: string | null
          updated_at?: string
          video_id?: string | null
          video_url?: string | null
        }
        Update: {
          claimed_at?: string | null
          course_id?: string
          created_at?: string
          description?: string | null
          duration_minutes?: number
          editor_id?: string | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          pdf_files?: NonNullable<Json>
          pdf_url?: string | null
          review_notes?: string | null
          review_status?: string
          section_id?: string | null
          sort_order?: number
          submitted_for_review_at?: string | null
          title?: string
          transcript?: string | null
          updated_at?: string
          video_id?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      live_sessions: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          embed_url: string | null
          id: string
          starts_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          embed_url?: string | null
          id?: string
          starts_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          embed_url?: string | null
          id?: string
          starts_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_sessions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      login_events: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device_type: string | null
          fingerprint: string | null
          hardware: string | null
          id: string
          ip: string | null
          screen: string | null
          timezone: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          fingerprint?: string | null
          hardware?: string | null
          id?: string
          ip?: string | null
          screen?: string | null
          timezone?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          fingerprint?: string | null
          hardware?: string | null
          id?: string
          ip?: string | null
          screen?: string | null
          timezone?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          assignment_enabled: boolean
          course_enabled: boolean
          exam_enabled: boolean
          montage_enabled: boolean
          parent_digest_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_enabled?: boolean
          course_enabled?: boolean
          exam_enabled?: boolean
          montage_enabled?: boolean
          parent_digest_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          assignment_enabled?: boolean
          course_enabled?: boolean
          exam_enabled?: boolean
          montage_enabled?: boolean
          parent_digest_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      parent_children: {
        Row: {
          created_at: string
          id: string
          parent_user_id: string
          status: string
          student_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          parent_user_id: string
          status?: string
          student_user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          parent_user_id?: string
          status?: string
          student_user_id?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          id: string
          instructions: string | null
          is_active: boolean
          key: string
          label: string
          number: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          instructions?: string | null
          is_active?: boolean
          key: string
          label: string
          number?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          id?: string
          instructions?: string | null
          is_active?: boolean
          key?: string
          label?: string
          number?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      payment_requests: {
        Row: {
          amount: number
          coupon_id: string | null
          course_id: string
          created_at: string
          id: string
          method: string
          note: string | null
          receipt_url: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          section_id: string | null
          sender_reference: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          coupon_id?: string | null
          course_id?: string
          created_at?: string
          id?: string
          method?: string
          note?: string | null
          receipt_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          section_id?: string | null
          sender_reference?: string
          status?: string
          user_id?: string
        }
        Update: {
          amount?: number
          coupon_id?: string | null
          course_id?: string
          created_at?: string
          id?: string
          method?: string
          note?: string | null
          receipt_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          section_id?: string | null
          sender_reference?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_requests_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_requests_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          coupon_id: string | null
          course_id: string | null
          created_at: string
          currency: string
          id: string
          provider: string
          provider_ref: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          coupon_id?: string | null
          course_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          provider?: string
          provider_ref?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          coupon_id?: string | null
          course_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          provider?: string
          provider_ref?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          birthdate: string | null
          child_link_code: string | null
          created_at: string
          device_id: string | null
          device_label: string | null
          device_registered_at: string | null
          full_name: string | null
          grade: string | null
          id: string
          level: string | null
          onboarded: boolean
          parent_name: string | null
          parent_phone: string | null
          phone: string | null
          stage_id: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          birthdate?: string | null
          child_link_code?: string | null
          created_at?: string
          device_id?: string | null
          device_label?: string | null
          device_registered_at?: string | null
          full_name?: string | null
          grade?: string | null
          id: string
          level?: string | null
          onboarded?: boolean
          parent_name?: string | null
          parent_phone?: string | null
          phone?: string | null
          stage_id?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          avatar_url?: string | null
          birthdate?: string | null
          child_link_code?: string | null
          created_at?: string
          device_id?: string | null
          device_label?: string | null
          device_registered_at?: string | null
          full_name?: string | null
          grade?: string | null
          id?: string
          level?: string | null
          onboarded?: boolean
          parent_name?: string | null
          parent_phone?: string | null
          phone?: string | null
          stage_id?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "stages"
            referencedColumns: ["id"]
          },
        ]
      }
      psych_call_requests: {
        Row: {
          created_at: string
          full_name: string
          id: string
          note: string | null
          phone: string
          preferred_time: string | null
          status: string
          topic: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          note?: string | null
          phone: string
          preferred_time?: string | null
          status?: string
          topic?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          note?: string | null
          phone?: string
          preferred_time?: string | null
          status?: string
          topic?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psych_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          sender_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          sender_id: string
          student_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          sender_id?: string
          student_id?: string
        }
        Relationships: []
      }
      questions: {
        Row: {
          correct_answer: string | null
          course_id: string
          created_at: string
          id: string
          options: NonNullable<Json>
          points: number
          quiz_id: string
          sort_order: number
          text: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          correct_answer?: string | null
          course_id: string
          created_at?: string
          id?: string
          options?: NonNullable<Json>
          points?: number
          quiz_id: string
          sort_order?: number
          text: string
          type?: string
          updated_at?: string
        }
        Update: {
          correct_answer?: string | null
          course_id?: string
          created_at?: string
          id?: string
          options?: NonNullable<Json>
          points?: number
          quiz_id?: string
          sort_order?: number
          text?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          course_id: string
          id: string
          quiz_id: string
          score: number
          submitted_at: string
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          course_id: string
          id?: string
          quiz_id: string
          score?: number
          submitted_at?: string
          total?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          course_id?: string
          id?: string
          quiz_id?: string
          score?: number
          submitted_at?: string
          total?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quizzes: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          lesson_id: string | null
          pass_score: number
          scheduled_at: string | null
          section_id: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          lesson_id?: string | null
          pass_score?: number
          scheduled_at?: string | null
          section_id?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          lesson_id?: string | null
          pass_score?: number
          scheduled_at?: string | null
          section_id?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quizzes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quizzes_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quizzes_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_hits: {
        Row: {
          bucket: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          id?: string
        }
        Update: {
          bucket?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      role_shares: {
        Row: {
          percentage: number
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          percentage?: number
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          percentage?: number
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      sections: {
        Row: {
          course_id: string
          created_at: string
          id: string
          price: number
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id?: string
          created_at?: string
          id?: string
          price?: number
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          price?: number
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sections_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      security_alerts: {
        Row: {
          created_at: string
          id: string
          message: string
          metadata: NonNullable<Json>
          resolved: boolean
          severity: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          metadata?: NonNullable<Json>
          resolved?: boolean
          severity?: string
          type: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          metadata?: NonNullable<Json>
          resolved?: boolean
          severity?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      site_metrics: {
        Row: {
          id: boolean
          updated_at: string
          visits: number
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          updated_at?: string
          visits?: number
        }
        Update: {
          id?: boolean
          updated_at?: string
          visits?: number
        }
        Relationships: []
      }
      stages: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          level: string
          name: string
          short: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          level: string
          name: string
          short?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          level?: string
          name?: string
          short?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      student_education_profiles: {
        Row: {
          academic_year_id: string | null
          created_at: string
          education_system_id: string
          grade: string
          track_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id?: string | null
          created_at?: string
          education_system_id: string
          grade: string
          track_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          academic_year_id?: string | null
          created_at?: string
          education_system_id?: string
          grade?: string
          track_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_education_profiles_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_education_profiles_education_system_id_fkey"
            columns: ["education_system_id"]
            isOneToOne: false
            referencedRelation: "education_systems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_education_profiles_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "baccalaureate_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      subjects: {
        Row: {
          academic_year_id: string | null
          active: boolean
          created_at: string
          education_system_id: string
          grade: string
          id: string
          is_required: boolean
          name_ar: string
          name_en: string | null
          subject_type: string
          track_id: string | null
        }
        ComputedFields: never
        Insert: {
          academic_year_id?: string | null
          active?: boolean
          created_at?: string
          education_system_id: string
          grade: string
          id?: string
          is_required?: boolean
          name_ar: string
          name_en?: string | null
          subject_type?: string
          track_id?: string | null
        }
        Update: {
          academic_year_id?: string | null
          active?: boolean
          created_at?: string
          education_system_id?: string
          grade?: string
          id?: string
          is_required?: boolean
          name_ar?: string
          name_en?: string | null
          subject_type?: string
          track_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subjects_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subjects_education_system_id_fkey"
            columns: ["education_system_id"]
            isOneToOne: false
            referencedRelation: "education_systems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subjects_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "baccalaureate_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          created_at: string
          id: string
          message: string
          responded_at: string | null
          responded_by: string | null
          response: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          responded_at?: string | null
          responded_by?: string | null
          response?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          responded_at?: string | null
          responded_by?: string | null
          response?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      teacher_applications: {
        Row: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          phone: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          full_name: string
          id?: string
          phone: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          full_name?: string
          id?: string
          phone?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      teachers: {
        Row: {
          bio: string | null
          created_at: string
          experience_years: number
          grade: string | null
          id: string
          image_url: string | null
          name: string
          profit_percentage: number
          rating: number
          sort_order: number
          stage: string | null
          students_label: string | null
          subject: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          experience_years?: number
          grade?: string | null
          id?: string
          image_url?: string | null
          name: string
          profit_percentage?: number
          rating?: number
          sort_order?: number
          stage?: string | null
          students_label?: string | null
          subject: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          experience_years?: number
          grade?: string | null
          id?: string
          image_url?: string | null
          name?: string
          profit_percentage?: number
          rating?: number
          sort_order?: number
          stage?: string | null
          students_label?: string | null
          subject?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      track_change_requests: {
        Row: {
          created_at: string
          current_track_id: string | null
          id: string
          requested_track_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_track_id?: string | null
          id?: string
          requested_track_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_user_id: string
        }
        Update: {
          created_at?: string
          current_track_id?: string | null
          id?: string
          requested_track_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "track_change_requests_current_track_id_fkey"
            columns: ["current_track_id"]
            isOneToOne: false
            referencedRelation: "baccalaureate_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "track_change_requests_requested_track_id_fkey"
            columns: ["requested_track_id"]
            isOneToOne: false
            referencedRelation: "baccalaureate_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      xp_ledger: {
        Row: {
          created_at: string
          id: string
          points: number
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          points?: number
          source: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          points?: number
          source?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_set_user_role: {
        Args: { _new_role: string; _target: string }
        Returns: undefined
      }
      admin_teachers: {
        Args: Record<PropertyKey, never>
        Returns: {
          bio: string | null
          created_at: string
          experience_years: number
          grade: string | null
          id: string
          image_url: string | null
          name: string
          profit_percentage: number
          rating: number
          sort_order: number
          stage: string | null
          students_label: string | null
          subject: string
          updated_at: string
          user_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "teachers"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      assignment_targets_student: {
        Args: { _assignment_id: string; _student_id: string }
        Returns: boolean
      }
      award_xp: {
        Args: { _points: number; _source: string; _user_id: string }
        Returns: undefined
      }
      bind_device: {
        Args: { _device_id: string; _label: string }
        Returns: string
      }
      check_quiz_answer: {
        Args: { _answer: string; _question_id: string }
        Returns: boolean
      }
      check_rate_limit: {
        Args: { _bucket: string; _max: number; _window_seconds: number }
        Returns: boolean
      }
      claim_certificate: {
        Args: { _course_id: string }
        Returns: {
          certificate_number: string
          course_id: string
          id: string
          issued_at: string
          status: string
          student_id: string
        }
        SetofOptions: {
          from: "*"
          to: "certificates"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      course_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          course_id: string
          hours: number
          lessons: number
          live_sessions: number
          students: number
          videos: number
        }[]
      }
      gen_enrollment_code: { Args: Record<PropertyKey, never>; Returns: string }
      generate_certificate_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_or_create_child_link_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_visits: { Args: Record<PropertyKey, never>; Returns: number }
      is_any_admin: { Args: { _user_id: string }; Returns: boolean }
      is_eligible_for_course: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      is_email_banned: { Args: { _email: string }; Returns: boolean }
      is_enrolled: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      is_parent_of: {
        Args: { _parent_id: string; _student_id: string }
        Returns: boolean
      }
      is_photographer: { Args: { _user_id: string }; Returns: boolean }
      is_support_staff: { Args: { _user_id: string }; Returns: boolean }
      leaderboard: {
        Args: { _limit?: number }
        Returns: {
          name: string
          rank: number
          user_id: string
          xp: number
        }[]
      }
      link_child_by_code: {
        Args: { _code: string }
        Returns: {
          created_at: string
          id: string
          parent_user_id: string
          status: string
          student_user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "parent_children"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      my_class_room: { Args: Record<PropertyKey, never>; Returns: string }
      my_xp: { Args: Record<PropertyKey, never>; Returns: number }
      owns_course: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      platform_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          courses: number
          lessons: number
          students: number
          teachers: number
          visits: number
        }[]
      }
      record_video_watch_event: {
        Args: {
          _course_id: string
          _duration: number
          _event: string
          _lesson_id: string
          _position: number
        }
        Returns: {
          completed: boolean
          completed_at: string | null
          course_id: string
          created_at: string
          id: string
          last_position_seconds: number
          last_watched_at: string | null
          lesson_id: string
          play_count: number
          total_watched_seconds: number
          updated_at: string
          user_id: string
          watch_percent: number
          watched_seconds: number
        }
        SetofOptions: {
          from: "*"
          to: "lesson_progress"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      request_track_change: {
        Args: { _requested_track_id: string }
        Returns: {
          created_at: string
          current_track_id: string | null
          id: string
          requested_track_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "track_change_requests"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reset_device: { Args: { _user_id: string }; Returns: undefined }
      review_payment_request: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: undefined
      }
      review_teacher_application: {
        Args: { _approve: boolean; _id: string; _notes?: string }
        Returns: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          phone: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        SetofOptions: {
          from: "*"
          to: "teacher_applications"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_track_change: {
        Args: { _approve: boolean; _request_id: string }
        Returns: {
          created_at: string
          current_track_id: string | null
          id: string
          requested_track_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "track_change_requests"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      send_admin_broadcast: {
        Args: {
          _body: string
          _link?: string
          _target_role: string
          _title: string
        }
        Returns: number
      }
      stage_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          stage_id: string
          students: number
          teachers: number
        }[]
      }
      teacher_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          students: number
          teacher_id: string
        }[]
      }
      verify_certificate: {
        Args: { _number: string }
        Returns: {
          certificate_number: string
          course_title: string
          issued_at: string
          status: string
          student_name: string
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "teacher"
        | "student"
        | "customer_service"
        | "secretary"
        | "montage"
        | "psychologist"
        | "admin_secondary"
        | "photographer"
        | "parent"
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
      app_role: [
        "admin",
        "teacher",
        "student",
        "customer_service",
        "secretary",
        "montage",
        "psychologist",
        "admin_secondary",
        "photographer",
        "parent",
      ],
    },
  },
} as const
