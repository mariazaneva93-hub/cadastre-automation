import { test } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import {
    expectStatus,
    expectProperty,
    expectValidPropertySchema
} from '../../helpers/apiAssertions';

test('Create post - valid data', async ({ propertyApi }) => {
    const property = generateProperty();

    const response = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    const body = await response.json();

    await test.step('Verify response status is 201', async () => {
        expectStatus(response, 201);
    });

    await test.step('Verify response schema', async () => {
        expectValidPropertySchema(body);
    });

    await test.step('Verify created property data', async () => {
        expectProperty(body, property);
    });
});