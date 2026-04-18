import { pgTable, text, timestamp, uuid, integer, boolean, jsonb } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  firebaseUid: text('firebase_uid').notNull().unique(),
  email: text('email'),
  displayName: text('display_name'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const interactionsTable = pgTable('interactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => usersTable.id),
  agentId: text('agent_id').notNull(),
  transcript: text('transcript'),
  summary: text('summary'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const patientsTable = pgTable('patients', {
  id: uuid('id').defaultRandom().primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  dob: text('dob'),
  contact: text('contact'),
  status: text('status'), // 'waiting', 'in_consultation', 'discharged', 'scheduled'
  triagePriority: text('triage_priority'), // 'low', 'medium', 'high', 'critical'
  medicalHistorySummary: text('medical_history_summary'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const activityLogsTable = pgTable('activity_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  eventTime: text('event_time').notNull(), // e.g. "10:42:18"
  eventDescription: text('event_description').notNull(),
  agent: text('agent').notNull(), // 'Insurance', 'Scheduling', 'Document', etc.
  status: text('status').notNull(), // 'done', 'alert', 'urgent'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const metricsTable = pgTable('metrics', {
  id: uuid('id').defaultRandom().primaryKey(),
  type: text('type').notNull(), // 'dashboard' or 'admin'
  label: text('label').notNull(),
  value: text('value').notNull(),
  subText: text('sub_text'),
  trend: text('trend'), // 'up', 'down', 'neutral'
  iconName: text('icon_name'), // e.g. 'Calendar', 'ShieldCheck'
});

export const insightsTable = pgTable('insights', {
  id: uuid('id').defaultRandom().primaryKey(),
  type: text('type').notNull(), // 'optimization', 'revenue', 'efficiency', 'patient'
  title: text('title').notNull(),
  description: text('description').notNull(),
  impact: text('impact').notNull(), // 'Low', 'Medium', 'High'
});
