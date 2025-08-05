
import { z } from 'zod';

// User schema for admin authentication
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string().email(),
  password_hash: z.string(),
  role: z.enum(['admin', 'editor']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// News article schema
export const newsSchema = z.object({
  id: z.number(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  excerpt: z.string().nullable(),
  featured_image: z.string().nullable(),
  category: z.enum(['news', 'event', 'achievement']),
  status: z.enum(['draft', 'published', 'archived']),
  published_at: z.coerce.date().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type News = z.infer<typeof newsSchema>;

// Study program/major schema
export const studyProgramSchema = z.object({
  id: z.number(),
  name: z.string(),
  code: z.string(),
  description: z.string(),
  requirements: z.string().nullable(),
  career_prospects: z.string().nullable(),
  duration_years: z.number().int(),
  featured_image: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type StudyProgram = z.infer<typeof studyProgramSchema>;

// Teacher/Staff schema
export const teacherSchema = z.object({
  id: z.number(),
  name: z.string(),
  position: z.string(),
  department: z.string().nullable(),
  bio: z.string().nullable(),
  qualifications: z.string().nullable(),
  photo: z.string().nullable(),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Teacher = z.infer<typeof teacherSchema>;

// Gallery schema for photos and videos
export const gallerySchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  media_url: z.string(),
  media_type: z.enum(['image', 'video']),
  category: z.string().nullable(),
  alt_text: z.string().nullable(),
  is_featured: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Gallery = z.infer<typeof gallerySchema>;

// Facility schema
export const facilitySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  features: z.string().nullable(),
  capacity: z.number().int().nullable(),
  location: z.string().nullable(),
  images: z.array(z.string()).nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Facility = z.infer<typeof facilitySchema>;

// Achievement schema
export const achievementSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  category: z.enum(['academic', 'sports', 'arts', 'community', 'other']),
  level: z.enum(['student', 'school', 'teacher']),
  date_achieved: z.coerce.date(),
  image: z.string().nullable(),
  participants: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Achievement = z.infer<typeof achievementSchema>;

// Alumni schema
export const alumniSchema = z.object({
  id: z.number(),
  name: z.string(),
  graduation_year: z.number().int(),
  study_program: z.string(),
  current_position: z.string().nullable(),
  current_company: z.string().nullable(),
  bio: z.string().nullable(),
  photo: z.string().nullable(),
  contact_email: z.string().email().nullable(),
  linkedin_url: z.string().nullable(),
  is_featured: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Alumni = z.infer<typeof alumniSchema>;

// Contact form submission schema
export const contactSubmissionSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string().nullable(),
  subject: z.string(),
  message: z.string(),
  status: z.enum(['unread', 'read', 'replied']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

// PPDB (New Student Admission) application schema
export const ppdbApplicationSchema = z.object({
  id: z.number(),
  student_name: z.string(),
  student_email: z.string().email(),
  student_phone: z.string(),
  parent_name: z.string(),
  parent_email: z.string().email(),
  parent_phone: z.string(),
  desired_program: z.string(),
  previous_school: z.string(),
  birth_date: z.coerce.date(),
  address: z.string(),
  documents: z.array(z.string()).nullable(),
  status: z.enum(['pending', 'reviewed', 'accepted', 'rejected']),
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type PPDBApplication = z.infer<typeof ppdbApplicationSchema>;

// Page content schema for static pages
export const pageContentSchema = z.object({
  id: z.number(),
  page_key: z.string(),
  title: z.string(),
  content: z.string(),
  meta_description: z.string().nullable(),
  is_published: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type PageContent = z.infer<typeof pageContentSchema>;

// Input schemas for creating/updating entities
export const createNewsInputSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  content: z.string().min(1),
  excerpt: z.string().nullable(),
  featured_image: z.string().nullable(),
  category: z.enum(['news', 'event', 'achievement']),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  published_at: z.coerce.date().nullable()
});

export type CreateNewsInput = z.infer<typeof createNewsInputSchema>;

export const createStudyProgramInputSchema = z.object({
  name: z.string().min(1),
  code: z.string().min(1),
  description: z.string().min(1),
  requirements: z.string().nullable(),
  career_prospects: z.string().nullable(),
  duration_years: z.number().int().positive(),
  featured_image: z.string().nullable(),
  is_active: z.boolean().default(true)
});

export type CreateStudyProgramInput = z.infer<typeof createStudyProgramInputSchema>;

export const createTeacherInputSchema = z.object({
  name: z.string().min(1),
  position: z.string().min(1),
  department: z.string().nullable(),
  bio: z.string().nullable(),
  qualifications: z.string().nullable(),
  photo: z.string().nullable(),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  is_active: z.boolean().default(true)
});

export type CreateTeacherInput = z.infer<typeof createTeacherInputSchema>;

export const createGalleryInputSchema = z.object({
  title: z.string().min(1),
  description: z.string().nullable(),
  media_url: z.string().url(),
  media_type: z.enum(['image', 'video']),
  category: z.string().nullable(),
  alt_text: z.string().nullable(),
  is_featured: z.boolean().default(false)
});

export type CreateGalleryInput = z.infer<typeof createGalleryInputSchema>;

export const createFacilityInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  features: z.string().nullable(),
  capacity: z.number().int().nullable(),
  location: z.string().nullable(),
  images: z.array(z.string()).nullable(),
  is_active: z.boolean().default(true)
});

export type CreateFacilityInput = z.infer<typeof createFacilityInputSchema>;

export const createAchievementInputSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(['academic', 'sports', 'arts', 'community', 'other']),
  level: z.enum(['student', 'school', 'teacher']),
  date_achieved: z.coerce.date(),
  image: z.string().nullable(),
  participants: z.string().nullable()
});

export type CreateAchievementInput = z.infer<typeof createAchievementInputSchema>;

export const createAlumniInputSchema = z.object({
  name: z.string().min(1),
  graduation_year: z.number().int().min(1950).max(new Date().getFullYear()),
  study_program: z.string().min(1),
  current_position: z.string().nullable(),
  current_company: z.string().nullable(),
  bio: z.string().nullable(),
  photo: z.string().nullable(),
  contact_email: z.string().email().nullable(),
  linkedin_url: z.string().url().nullable(),
  is_featured: z.boolean().default(false)
});

export type CreateAlumniInput = z.infer<typeof createAlumniInputSchema>;

export const createContactSubmissionInputSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().nullable(),
  subject: z.string().min(1),
  message: z.string().min(1)
});

export type CreateContactSubmissionInput = z.infer<typeof createContactSubmissionInputSchema>;

export const createPPDBApplicationInputSchema = z.object({
  student_name: z.string().min(1),
  student_email: z.string().email(),
  student_phone: z.string().min(1),
  parent_name: z.string().min(1),
  parent_email: z.string().email(),
  parent_phone: z.string().min(1),
  desired_program: z.string().min(1),
  previous_school: z.string().min(1),
  birth_date: z.coerce.date(),
  address: z.string().min(1),
  documents: z.array(z.string()).nullable()
});

export type CreatePPDBApplicationInput = z.infer<typeof createPPDBApplicationInputSchema>;

export const updatePageContentInputSchema = z.object({
  page_key: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  meta_description: z.string().nullable(),
  is_published: z.boolean().default(true)
});

export type UpdatePageContentInput = z.infer<typeof updatePageContentInputSchema>;
