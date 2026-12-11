
import { test } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import { expectStatus } from '../../helpers/apiAssertions';

test('DELETE property', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const deleteResponse = await test.step('Delete property - DELETE /properties/:identifier', async () => {
        return await propertyApi.deleteProperty(property.identifier);
    });

    await test.step('Verify property was deleted', async () => {
        expectStatus(deleteResponse, 204);
    });

    const getResponse = await test.step('Get deleted property - GET /properties/:identifier', async () => {
        return await propertyApi.getProperty(property.identifier);
    });

    await test.step('Verify property no longer exists', async () => {
        expectStatus(getResponse, 404);
    });
});
