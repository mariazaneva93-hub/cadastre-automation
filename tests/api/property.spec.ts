
import { test } from '../../fixtures/api.fixtures';
import { generateProperty } from '../../test-data/propertyData';
import { expectStatus } from '../../helpers/apiAssertions';
test('Create post - valid data', async ({ propertyApi }) => {
    const property = generateProperty();

    const response = await propertyApi.createProperty(property);

    expectStatus(response, 201);
});
