
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createNewsInputSchema,
  createStudyProgramInputSchema,
  createTeacherInputSchema,
  createGalleryInputSchema,
  createFacilityInputSchema,
  createAchievementInputSchema,
  createAlumniInputSchema,
  createContactSubmissionInputSchema,
  createPPDBApplicationInputSchema,
  updatePageContentInputSchema
} from './schema';

// Import handlers
import { getNews } from './handlers/get_news';
import { getNewsBySlug } from './handlers/get_news_by_slug';
import { createNews } from './handlers/create_news';
import { getStudyPrograms } from './handlers/get_study_programs';
import { createStudyProgram } from './handlers/create_study_program';
import { getTeachers } from './handlers/get_teachers';
import { createTeacher } from './handlers/create_teacher';
import { getGallery } from './handlers/get_gallery';
import { createGalleryItem } from './handlers/create_gallery_item';
import { getFacilities } from './handlers/get_facilities';
import { createFacility } from './handlers/create_facility';
import { getAchievements } from './handlers/get_achievements';
import { createAchievement } from './handlers/create_achievement';
import { getAlumni } from './handlers/get_alumni';
import { createAlumni } from './handlers/create_alumni';
import { createContactSubmission } from './handlers/create_contact_submission';
import { getContactSubmissions } from './handlers/get_contact_submissions';
import { createPPDBApplication } from './handlers/create_ppdb_application';
import { getPPDBApplications } from './handlers/get_ppdb_applications';
import { getPageContent } from './handlers/get_page_content';
import { updatePageContent } from './handlers/update_page_content';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // News & Events
  getNews: publicProcedure
    .query(() => getNews()),
  getNewsBySlug: publicProcedure
    .input(z.string())
    .query(({ input }) => getNewsBySlug(input)),
  createNews: publicProcedure
    .input(createNewsInputSchema)
    .mutation(({ input }) => createNews(input)),

  // Study Programs
  getStudyPrograms: publicProcedure
    .query(() => getStudyPrograms()),
  createStudyProgram: publicProcedure
    .input(createStudyProgramInputSchema)
    .mutation(({ input }) => createStudyProgram(input)),

  // Teachers & Staff
  getTeachers: publicProcedure
    .query(() => getTeachers()),
  createTeacher: publicProcedure
    .input(createTeacherInputSchema)
    .mutation(({ input }) => createTeacher(input)),

  // Gallery
  getGallery: publicProcedure
    .query(() => getGallery()),
  createGalleryItem: publicProcedure
    .input(createGalleryInputSchema)
    .mutation(({ input }) => createGalleryItem(input)),

  // Facilities
  getFacilities: publicProcedure
    .query(() => getFacilities()),
  createFacility: publicProcedure
    .input(createFacilityInputSchema)
    .mutation(({ input }) => createFacility(input)),

  // Achievements
  getAchievements: publicProcedure
    .query(() => getAchievements()),
  createAchievement: publicProcedure
    .input(createAchievementInputSchema)
    .mutation(({ input }) => createAchievement(input)),

  // Alumni
  getAlumni: publicProcedure
    .query(() => getAlumni()),
  createAlumni: publicProcedure
    .input(createAlumniInputSchema)
    .mutation(({ input }) => createAlumni(input)),

  // Contact Form
  createContactSubmission: publicProcedure
    .input(createContactSubmissionInputSchema)
    .mutation(({ input }) => createContactSubmission(input)),
  getContactSubmissions: publicProcedure
    .query(() => getContactSubmissions()),

  // PPDB (New Student Admission)
  createPPDBApplication: publicProcedure
    .input(createPPDBApplicationInputSchema)
    .mutation(({ input }) => createPPDBApplication(input)),
  getPPDBApplications: publicProcedure
    .query(() => getPPDBApplications()),

  // Page Content Management
  getPageContent: publicProcedure
    .input(z.string())
    .query(({ input }) => getPageContent(input)),
  updatePageContent: publicProcedure
    .input(updatePageContentInputSchema)
    .mutation(({ input }) => updatePageContent(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`School Website TRPC server listening at port: ${port}`);
}

start();
