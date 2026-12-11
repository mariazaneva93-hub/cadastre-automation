
import { expect, APIResponse } from '@playwright/test';
import { Property } from '../models/property';
import { propertySchema } from '../models/property.schema';

export function expectStatus(response: APIResponse, expectedStatus: number): void {
    expect(response.status()).toBe(expectedStatus);
}

export function expectProperty(
    actual: Property,
    expected: Property
): void {
    expect(actual.identifier).toBe(expected.identifier);
    expect(actual.area).toBe(expected.area);
    expect(actual.ownerId).toBe(expected.ownerId);
}

export function expectValidPropertySchema(actual: unknown): void {
    expect(() => propertySchema.parse(actual)).not.toThrow();
}