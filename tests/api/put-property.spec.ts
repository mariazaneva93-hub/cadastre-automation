
import { generateProperty } from '../../test-data/propertyData';
import { generateUpdateProperty } from '../../test-data/updatePropertyData';
import { test, expect } from '../../fixtures/api.fixtures';
import { expectStatus } from '../../helpers/apiAssertions';

test('Put post by id', async ({ propertyApi }) => {
    const property = generateProperty();
    const updateProperty = generateUpdateProperty(property.identifier);
    // 1. Създаваме имот
    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);
     

    // 2. Актуализираме имота
    const response = await propertyApi.updateProperty(
        property.identifier,
        updateProperty
    );

expectStatus(response, 200);

    // 3. Проверяваме актуализираните данни
    const body = await response.json();

    expect(body.identifier).toBe(updateProperty.identifier);
    expect(body.area).toBe(updateProperty.area);
    expect(body.ownerId).toBe(updateProperty.ownerId);
});

test('Update non-existing property', async ({ propertyApi }) => {
    const updateProperty = generateUpdateProperty('non-existing-id');
    const response = await propertyApi.updateProperty(
        'non-existing-id',
        updateProperty
    );

    expectStatus(response, 404);
});
test('should return 400 when updating property with negative area', async ({ propertyApi }) => {
    const property = generateProperty();
    const updateProperty = generateUpdateProperty(property.identifier);
    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);
   

    const createdProperty = await createResponse.json();

    const updateResponse = await propertyApi.updateProperty(
        createdProperty.identifier,
        {
            ...updateProperty,
            area: -100,
        },
    );

    expectStatus(updateResponse, 400);
});