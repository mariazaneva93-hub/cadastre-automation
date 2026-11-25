import { test, expect } from '@playwright/test';
import { invalidProperty } from '../../test-data/InvalidPropertyData';

test('Create post - invalid data', async ({ request }) => {
    const response = await request.post('/properties', {
        data: invalidProperty
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.error).toBe('Area must be a positive number');
});