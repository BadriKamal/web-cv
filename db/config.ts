import { column, defineDb, defineTable } from "astro:db";

const User = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    username: column.text({ unique: true }),
    password: column.text(),
  },
});

const Session = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    token: column.text({ unique: true }),
    userId: column.number(),
    expiresAt: column.number(),
  },
});

const Profile = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    name: column.text(),
    headlineId: column.text(),
    headlineEn: column.text(),
    aboutId: column.text(),
    aboutEn: column.text(),
    avatarUrl: column.text({ optional: true }),
    location: column.text({ optional: true }),
    email: column.text({ optional: true }),
    phone: column.text({ optional: true }),
    githubUrl: column.text({ optional: true }),
    linkedinUrl: column.text({ optional: true }),
    websiteUrl: column.text({ optional: true }),
  },
});

const Experience = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    roleId: column.text(),
    roleEn: column.text(),
    company: column.text(),
    startDate: column.text(),
    endDate: column.text({ optional: true }),
    isCurrent: column.boolean({ default: false }),
    descriptionId: column.text(),
    descriptionEn: column.text(),
    sortOrder: column.number({ default: 0 }),
  },
});

const Project = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    title: column.text(),
    summaryId: column.text(),
    summaryEn: column.text(),
    stack: column.text({ optional: true }),
    repoUrl: column.text({ optional: true }),
    demoUrl: column.text({ optional: true }),
    featured: column.boolean({ default: false }),
    sortOrder: column.number({ default: 0 }),
  },
});

const Skill = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    name: column.text(),
    category: column.text(),
    level: column.text(),
    sortOrder: column.number({ default: 0 }),
  },
});

const Education = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    school: column.text(),
    degreeId: column.text(),
    degreeEn: column.text(),
    startYear: column.text(),
    endYear: column.text({ optional: true }),
    descriptionId: column.text({ optional: true }),
    descriptionEn: column.text({ optional: true }),
    sortOrder: column.number({ default: 0 }),
  },
});

const Contact = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    platform: column.text(),
    label: column.text(),
    url: column.text(),
    sortOrder: column.number({ default: 0 }),
  },
});

export default defineDb({
  tables: {
    User,
    Session,
    Profile,
    Experience,
    Project,
    Skill,
    Education,
    Contact,
  },
});
