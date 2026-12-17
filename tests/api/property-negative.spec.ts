
import { test, expect } from '../../fixtures/api.fixtures';
import { invalidProperty } from '../../test-data/invalidPropertyData';

test('Create post - invalid data', async ({ request }) => {
    const response = await request.post('/properties', {
        data: invalidProperty,
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.error).toBe('Area must be a positive number');
});
