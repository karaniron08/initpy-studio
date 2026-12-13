import { z } from 'zod';
import { ALLOWED_DEMO_SLUGS, ALLOWED_PACK_LABELS } from '../data/demos';
import { sanitizeText } from './sanitize';

const cleanString = (val: string) => sanitizeText(val);

export const ProjectBriefSchema = z.object({
  name: z
    .string()
    .transform(cleanString)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your name (at least 2 characters).')
        .max(80, 'Name must be 80 characters or fewer.')
    ),
  email: z
    .string()
    .transform((v) => cleanString(v).toLowerCase())
    .pipe(
      z
        .string()
        .email('Please enter a valid business email address.')
        .max(120, 'Email must be 120 characters or fewer.')
    ),
  pack: z.enum(ALLOWED_PACK_LABELS, {
    error: 'Please select a valid package tier.',
  }),
  seoAddon: z.boolean().default(false),
  referenceDemo: z
    .string()
    .transform(cleanString)
    .refine((val) => val === '' || ALLOWED_DEMO_SLUGS.includes(val), {
      message: 'Selected demo must match one of our 9 pre-built demos.',
    })
    .default(''),
  notes: z
    .string()
    .transform(cleanString)
    .pipe(z.string().max(1500, 'Project notes must be 1,500 characters or fewer.'))
    .default(''),
});

export type ProjectBriefInput = z.input<typeof ProjectBriefSchema>;
export type ValidatedProjectBrief = z.output<typeof ProjectBriefSchema>;
