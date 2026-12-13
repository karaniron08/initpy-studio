import { z } from 'zod';
import { ALLOWED_PACK_LABELS } from '../data/demos';
import { BOOKING_DAYS, BOOKING_SLOTS } from '../data/pricing';
import { sanitizeText } from './sanitize';

export {
  ProjectBriefSchema,
  type ProjectBriefInput,
  type ValidatedProjectBrief,
} from './briefSchema';

const cleanString = (val: string) => sanitizeText(val);

export const CallBookingSchema = z.object({
  day: z.enum(BOOKING_DAYS, {
    error: 'Please select an available day.',
  }),
  slot: z.enum(BOOKING_SLOTS, {
    error: 'Please select an available time slot.',
  }),
  name: z
    .string()
    .transform(cleanString)
    .pipe(z.string().max(80, 'Name must be 80 characters or fewer.'))
    .optional()
    .default(''),
  email: z
    .string()
    .transform((v) => cleanString(v).toLowerCase())
    .refine((v) => v === '' || z.string().email().max(120).safeParse(v).success, {
      message: 'Please enter a valid email address.',
    })
    .optional()
    .default(''),
  pack: z.enum(ALLOWED_PACK_LABELS).optional().default('Growth ($1,299)'),
});

export type CallBookingInput = z.input<typeof CallBookingSchema>;
export type ValidatedCallBooking = z.output<typeof CallBookingSchema>;
