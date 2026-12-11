
import { z } from 'zod';

export const propertySchema = z.object({
    identifier: z.string().min(1),
    area: z.number().positive(),
    ownerId: z.number().int().positive(),
});

export type Property = z.infer<typeof propertySchema>;
