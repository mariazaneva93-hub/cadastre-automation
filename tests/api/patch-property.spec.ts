import { test } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import {
    expectStatus,
    expectProperty,
    expectValidPropertySchema
} from '../../helpers/apiAssertions';

test('PATCH property by identifier', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const updateResponse = await test.step('Update property area - PATCH /properties/:identifier', async () => {
        return await propertyApi.patchProperty(
            property.identifier,
            { area: 500 }
        );
    });

    await test.step('Verify updated property data', async () => {
        expectStatus(updateResponse, 200);

        const body = await updateResponse.json();

        expectValidPropertySchema(body);

        expectProperty(body, {
            ...property,
            area: 500,
        });
    });
});

test('PATCH property with non-existing identifier returns 404', async ({ propertyApi }) => {
    const updateResponse = await test.step('Update non-existing property', async () => {
        return await propertyApi.patchProperty(
            'non-existing-id',
            { area: 500 }
        );
    });

    await test.step('Verify response status is 404', async () => {
        expectStatus(updateResponse, 404);
    });
});

test('PATCH property with invalid area returns 400', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const updateResponse = await test.step('Update property with invalid area', async () => {
        return await propertyApi.patchProperty(
            property.identifier,
            { area: -100 }
        );
    });

    await test.step('Verify response status is 400', async () => {
        expectStatus(updateResponse, 400);
    });
});

test('PATCH property with invalid ownerId returns 400', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const updateResponse = await test.step('Update property with invalid ownerId', async () => {
        return await propertyApi.patchProperty(
            property.identifier,
            { ownerId: 0 }
        );
    });

    await test.step('Verify response status is 400', async () => {
        expectStatus(updateResponse, 400);
    });
});

test('PATCH property with invalid area does not modify existing data', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const updateResponse = await test.step('Attempt PATCH with invalid area', async () => {
        return await propertyApi.patchProperty(
            property.identifier,
            { area: -100 }
        );
    });

    await test.step('Verify PATCH response status is 400', async () => {
        expectStatus(updateResponse, 400);
    });

    const getResponse = await test.step('Get property after failed PATCH', async () => {
        return await propertyApi.getProperty(property.identifier);
    });

    await test.step('Verify original property data was not modified', async () => {
        expectStatus(getResponse, 200);

        const body = await getResponse.json();

        expectValidPropertySchema(body);
        expectProperty(body, property);
    });
});

test('PATCH property with invalid ownerId does not modify existing data', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const updateResponse = await test.step('Attempt PATCH with invalid ownerId', async () => {
        return await propertyApi.patchProperty(
            property.identifier,
            { ownerId: 0 }
        );
    });

    await test.step('Verify PATCH response status is 400', async () => {
        expectStatus(updateResponse, 400);
    });

    const getResponse = await test.step('Get property after failed PATCH', async () => {
        return await propertyApi.getProperty(property.identifier);
    });

    await test.step('Verify original property data was not modified', async () => {
        expectStatus(getResponse, 200);

        const body = await getResponse.json();

        expectValidPropertySchema(body);
        expectProperty(body, property);
    });
});