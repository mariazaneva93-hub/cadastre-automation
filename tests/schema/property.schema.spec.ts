import { test, expect } from '@playwright/test';
import { propertySchema } from '../../models/property.schema';

test('should accept valid property data', () => {
    const property = {
        identifier: '68134.512.123456',
        area: 350,
        ownerId: 2,
    };

    const result = propertySchema.safeParse(property);

    expect(result.success).toBe(true);
});
test('should reject property with empty identifier', () => {
    const property = {
        identifier: '',
        area: 350,
        ownerId: 2,
    };

    const result = propertySchema.safeParse(property);

    expect(result.success).toBe(false);
});
test('should reject property with negative area', () => {
    const property = {
        identifier: '68134.512.123456',
        area: -100,
        ownerId: 2,
    };

    const result = propertySchema.safeParse(property);

    expect(result.success).toBe(false);
});
test('should reject property with zero ownerId', () => {
    const property = {
        identifier: '68134.512.123456',
        area: 350,
        ownerId: 0,
    };

    const result = propertySchema.safeParse(property);

    expect(result.success).toBe(false);
});
test('should reject property with zero area', () => {
    const property = {
        identifier: '68134.512.123456',
        area: 0,
        ownerId: 2,
    };

    const result = propertySchema.safeParse(property);

    expect(result.success).toBe(false);
});
test('should reject property with decimal ownerId', () => {
    const property = {
        identifier: '68134.512.123456',
        area: 350,
        ownerId: 2.5,
    };

    const result = propertySchema.safeParse(property);

    expect(result.success).toBe(false);
});