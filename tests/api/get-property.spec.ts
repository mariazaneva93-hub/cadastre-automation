import { test, expect } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import { expectStatus } from '../../helpers/apiAssertions';

test('should create and get a property', async ({ propertyApi }) => {
    const property = generateProperty();

    const response = await propertyApi.createProperty(property);
    expectStatus(response, 201);

    const body = await response.json();

    expect(body.identifier).toBe(property.identifier);
    expect(body.area).toBe(property.area);
    expect(body.ownerId).toBe(property.ownerId);

    const getResponse = await propertyApi.getProperty(property.identifier);
    expectStatus(getResponse, 200);

    const getBody = await getResponse.json();

    expect(getBody.identifier).toBe(property.identifier);
    expect(getBody.area).toBe(property.area);
    expect(getBody.ownerId).toBe(property.ownerId);
});