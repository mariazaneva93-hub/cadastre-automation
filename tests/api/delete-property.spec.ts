import { test } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import { expectStatus } from '../../helpers/apiAssertions';

test('DELETE property', async ({ propertyApi }) => { 
  const property = generateProperty();
  // 1. Създаваме имот
  const createResponse = await propertyApi.createProperty(property);
  expectStatus(createResponse, 201);

  // 2. Изтриваме имота
  const deleteResponse = await propertyApi.deleteProperty(
    property.identifier
  );
  expectStatus(deleteResponse, 204);

  // 3. Проверяваме, че имотът вече не съществува
  const getResponse = await propertyApi.getProperty(
    property.identifier
  );
  expectStatus(getResponse, 404);
});