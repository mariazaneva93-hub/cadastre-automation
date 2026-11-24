import { expect, APIResponse } from '@playwright/test';

export function expectStatus(response: APIResponse, expectedStatus: number): void {
    expect(response.status()).toBe(expectedStatus);
}