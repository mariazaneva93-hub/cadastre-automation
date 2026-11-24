
import { test as base } from '@playwright/test';
import { PropertyApi } from '../api/propertyApi';

type ApiFixtures = {
    propertyApi: PropertyApi;
};

export const test = base.extend<ApiFixtures>({
    propertyApi: async ({ request }, use) => {
        const propertyApi = new PropertyApi(request);

        await use(propertyApi);
    },
});

export { expect } from '@playwright/test';
