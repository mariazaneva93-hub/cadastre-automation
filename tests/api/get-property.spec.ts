
import { test } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import {
    expectStatus,
    expectProperty,
    expectValidPropertySchema
} from '../../helpers/apiAssertions';

test('should create and get a property', async ({ propertyApi }) => {
    const property = generateProperty();

    const response = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify POST response', async () => {
        expectStatus(response, 201);

        const body = await response.json();
        expectProperty(body, property);
    });

    const getResponse = await test.step('Get property - GET /properties/:identifier', async () => {
        return await propertyApi.getProperty(property.identifier);
    });

    await test.step('Verify GET response', async () => {
        expectStatus(getResponse, 200);

        const getBody = await getResponse.json();

        expectValidPropertySchema(getBody);
        expectProperty(getBody, property);
    });
});
