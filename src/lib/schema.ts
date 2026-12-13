import { z } from 'zod'

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Дата в формате ГГГГ-ММ-ДД')

export const timeOfDaySchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Время в формате ЧЧ:ММ')

export const slugSchema = z
  .string()
  .min(2)
  .max(48)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Только латиница в нижнем регистре, цифры и дефис')

export const phoneSchema = z
  .string()
  .min(6)
  .max(24)
  .regex(/^[+\d\s()-]+$/, 'Телефон: цифры, пробелы, +, -, скобки')

export const serviceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(80),
  description: z.string().max(400).default(''),
  priceRub: z.number().int().nonnegative(),
  durationMinutes: z.number().int().positive(),
  prepBufferMinutes: z.number().int().nonnegative().default(15),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
})

export const businessHoursSchema = z.object({
  weekday: z.number().int().min(1).max(7),
  opensAt: timeOfDaySchema,
  closesAt: timeOfDaySchema,
  isClosed: z.boolean().default(false),
})

export const closureSchema = z.object({
  date: isoDateSchema,
  reason: z.string().max(120).default(''),
})

export const baySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(60),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
})

export const workPhotoSchema = z.object({
  id: z.string().min(1),
  imagePath: z.string().min(1),
  caption: z.string().max(160).default(''),
  sortOrder: z.number().int().default(0),
})

export const infoCardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(60),
  body: z.string().min(1).max(400),
  sortOrder: z.number().int().default(0),
})

export const contactsSchema = z.object({
  phone: phoneSchema,
  address: z.string().min(1).max(200),
  mapUrl: z.string().url().optional(),
  socialUrl: z.string().url().optional(),
  timezone: z.string().min(1).default('Europe/Moscow'),
})

export const tenantSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1).max(80),
  tagline: z.string().max(160).default(''),
  description: z.string().max(600).default(''),
  logoPath: z.string().optional(),
  heroImagePath: z.string().min(1),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .default('#4690FF'),
  contacts: contactsSchema,
  services: z.array(serviceSchema).min(1),
  bays: z.array(baySchema).min(1),
  businessHours: z.array(businessHoursSchema).length(7),
  closures: z.array(closureSchema).default([]),
  works: z.array(workPhotoSchema).default([]),
  infoCards: z.array(infoCardSchema).max(3).default([]),
  cancelPolicyHours: z.number().int().nonnegative().default(24),
  isPublished: z.boolean().default(false),
})

export type Tenant = z.infer<typeof tenantSchema>
export type Service = z.infer<typeof serviceSchema>
export type Bay = z.infer<typeof baySchema>
export type BusinessHours = z.infer<typeof businessHoursSchema>
export type WorkPhoto = z.infer<typeof workPhotoSchema>
export type InfoCard = z.infer<typeof infoCardSchema>
