
import { generateProperty } from '../../test-data/propertyData';
import { generateUpdateProperty } from '../../test-data/updatePropertyData';
import { test } from '../../fixtures/api.fixtures';
import {
    expectStatus,
    expectProperty,
    expectValidPropertySchema
} from '../../helpers/apiAssertions';

test('Put post by id', async ({ propertyApi }) => {
    const property = generateProperty();
    const updateProperty = generateUpdateProperty(property.identifier);

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const response = await test.step('Update property - PUT /properties/:identifier', async () => {
        return await propertyApi.updateProperty(
            property.identifier,
            updateProperty
        );
    });

    await test.step('Verify updated property', async () => {
        expectStatus(response, 200);

        const body = await response.json();

        expectValidPropertySchema(body);
        expectProperty(body, updateProperty);
    });
});

test('Update non-existing property', async ({ propertyApi }) => {
    const updateProperty = generateUpdateProperty('non-existing-id');

    const response = await test.step('Update non-existing property', async () => {
        return await propertyApi.updateProperty(
            'non-existing-id',
            updateProperty
        );
    });

    await test.step('Verify response status is 404', async () => {
        expectStatus(response, 404);
    });
});

test('should return 400 when updating property with negative area', async ({ propertyApi }) => {
    const property = generateProperty();
    const updateProperty = generateUpdateProperty(property.identifier);

    const createResponse = await test.step('Create property - POST /properties', async () => {
        return await propertyApi.createProperty(property);
    });

    await test.step('Verify property was created', async () => {
        expectStatus(createResponse, 201);
    });

    const createdProperty = await createResponse.json();

    const updateResponse = await test.step('Update property with negative area', async () => {
        return await propertyApi.updateProperty(
            createdProperty.identifier,
            {
                ...updateProperty,
                area: -100,
            },
        );
    });

    await test.step('Verify response status is 400', async () => {
        expectStatus(updateResponse, 400);
    });
});
