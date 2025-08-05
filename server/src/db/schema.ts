
import { serial, text, pgTable, timestamp, integer, boolean, jsonb, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const userRoleEnum = pgEnum('user_role', ['admin', 'editor']);
export const newsStatusEnum = pgEnum('news_status', ['draft', 'published', 'archived']);
export const newsCategoryEnum = pgEnum('news_category', ['news', 'event', 'achievement']);
export const mediaTypeEnum = pgEnum('media_type', ['image', 'video']);
export const achievementCategoryEnum = pgEnum('achievement_category', ['academic', 'sports', 'arts', 'community', 'other']);
export const achievementLevelEnum = pgEnum('achievement_level', ['student', 'school', 'teacher']);
export const contactStatusEnum = pgEnum('contact_status', ['unread', 'read', 'replied']);
export const ppdbStatusEnum = pgEnum('ppdb_status', ['pending', 'reviewed', 'accepted', 'rejected']);

// Users table for admin authentication
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull().default('editor'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// News articles table
export const newsTable = pgTable('news', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  content: text('content').notNull(),
  excerpt: text('excerpt'),
  featured_image: text('featured_image'),
  category: newsCategoryEnum('category').notNull(),
  status: newsStatusEnum('status').notNull().default('draft'),
  published_at: timestamp('published_at'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Study programs/majors table
export const studyProgramsTable = pgTable('study_programs', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull().unique(),
  description: text('description').notNull(),
  requirements: text('requirements'),
  career_prospects: text('career_prospects'),
  duration_years: integer('duration_years').notNull(),
  featured_image: text('featured_image'),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Teachers and staff table
export const teachersTable = pgTable('teachers', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  position: text('position').notNull(),
  department: text('department'),
  bio: text('bio'),
  qualifications: text('qualifications'),
  photo: text('photo'),
  email: text('email'),
  phone: text('phone'),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Gallery table for photos and videos
export const galleryTable = pgTable('gallery', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  media_url: text('media_url').notNull(),
  media_type: mediaTypeEnum('media_type').notNull(),
  category: text('category'),
  alt_text: text('alt_text'),
  is_featured: boolean('is_featured').notNull().default(false),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Facilities table
export const facilitiesTable = pgTable('facilities', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  features: text('features'),
  capacity: integer('capacity'),
  location: text('location'),
  images: jsonb('images'), // Array of image URLs stored as JSON
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Achievements table
export const achievementsTable = pgTable('achievements', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  category: achievementCategoryEnum('category').notNull(),
  level: achievementLevelEnum('level').notNull(),
  date_achieved: timestamp('date_achieved').notNull(),
  image: text('image'),
  participants: text('participants'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Alumni table
export const alumniTable = pgTable('alumni', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  graduation_year: integer('graduation_year').notNull(),
  study_program: text('study_program').notNull(),
  current_position: text('current_position'),
  current_company: text('current_company'),
  bio: text('bio'),
  photo: text('photo'),
  contact_email: text('contact_email'),
  linkedin_url: text('linkedin_url'),
  is_featured: boolean('is_featured').notNull().default(false),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Contact form submissions table
export const contactSubmissionsTable = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  status: contactStatusEnum('status').notNull().default('unread'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// PPDB (New Student Admission) applications table
export const ppdbApplicationsTable = pgTable('ppdb_applications', {
  id: serial('id').primaryKey(),
  student_name: text('student_name').notNull(),
  student_email: text('student_email').notNull(),
  student_phone: text('student_phone').notNull(),
  parent_name: text('parent_name').notNull(),
  parent_email: text('parent_email').notNull(),
  parent_phone: text('parent_phone').notNull(),
  desired_program: text('desired_program').notNull(),
  previous_school: text('previous_school').notNull(),
  birth_date: timestamp('birth_date').notNull(),
  address: text('address').notNull(),
  documents: jsonb('documents'), // Array of document URLs stored as JSON
  status: ppdbStatusEnum('status').notNull().default('pending'),
  notes: text('notes'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Page content table for static pages
export const pageContentTable = pgTable('page_content', {
  id: serial('id').primaryKey(),
  page_key: text('page_key').notNull().unique(), // e.g., 'home', 'about', 'vision-mission'
  title: text('title').notNull(),
  content: text('content').notNull(),
  meta_description: text('meta_description'),
  is_published: boolean('is_published').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Export all tables for relation queries
export const tables = {
  users: usersTable,
  news: newsTable,
  studyPrograms: studyProgramsTable,
  teachers: teachersTable,
  gallery: galleryTable,
  facilities: facilitiesTable,
  achievements: achievementsTable,
  alumni: alumniTable,
  contactSubmissions: contactSubmissionsTable,
  ppdbApplications: ppdbApplicationsTable,
  pageContent: pageContentTable
};
