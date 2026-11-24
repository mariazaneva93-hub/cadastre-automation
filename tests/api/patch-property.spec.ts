import { test, expect } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import { expectStatus } from '../../helpers/apiAssertions';


test('PATCH property by identifier', async ({ propertyApi }) => {
    const property = generateProperty();
    // 1. Създаваме имот
    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);

    // 2. Променяме само площта
    const updateResponse = await propertyApi.patchProperty(
        property.identifier,
        { area: 500 }
    );

    expectStatus(updateResponse, 200);

    // 3. Проверяваме резултата
    const body = await updateResponse.json();

    expect(body.identifier).toBe(property.identifier);
    expect(body.area).toBe(500);
    expect(body.ownerId).toBe(property.ownerId);
});
test('PATCH property with non-existing identifier returns 404', async ({ propertyApi }) => {

    const updateResponse = await propertyApi.patchProperty(
        'non-existing-id',
        { area: 500 }
    );

    expectStatus(updateResponse, 404);
});
test('PATCH property with invalid area returns 400', async ({ propertyApi }) => {
    const property = generateProperty();
    // Създаваме имот
    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);

    // Опитваме да променим имота с невалидна площ
    const updateResponse = await propertyApi.patchProperty(
        property.identifier,
        { area: -100 }
    );

    // Проверяваме статус 400
    expectStatus(updateResponse, 400);
});
test('PATCH property with invalid ownerId returns 400', async ({ propertyApi }) => {
    const property = generateProperty();
    // Създаваме имот
    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);

    // Опитваме да променим имота с невалиден ownerId
    const updateResponse = await propertyApi.patchProperty(
        property.identifier,
        { ownerId: 0 }
    );

    // Проверяваме, че сървърът връща 400
    expectStatus(updateResponse, 400);
});
test('PATCH property with invalid area does not modify existing data', async ({ propertyApi }) => {
    const property = generateProperty();

    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);

    const updateResponse = await propertyApi.patchProperty(
        property.identifier,
        { area: -100 }
    );

    expectStatus(updateResponse, 400);

    const getResponse = await propertyApi.getProperty(property.identifier);
    expectStatus(getResponse, 200);

    const body = await getResponse.json();
    expect(body.area).toBe(350);
});
test('PATCH property with invalid ownerId does not modify existing data', async ({ propertyApi }) => {
    const property = generateProperty();

    // 1. Създаваме имот
    const createResponse = await propertyApi.createProperty(property);
    expectStatus(createResponse, 201);

    // 2. Изпращаме PATCH с невалиден ownerId
    const updateResponse = await propertyApi.patchProperty(
        property.identifier,
        { ownerId: 0 }
    );

    expectStatus(updateResponse, 400);

    // 3. Проверяваме дали данните са останали непроменени
    const getResponse = await propertyApi.getProperty(property.identifier);
    expectStatus(getResponse, 200);

    const body = await getResponse.json();
    expect(body.ownerId).toBe(2);
});