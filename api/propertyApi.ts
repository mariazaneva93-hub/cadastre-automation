import { APIRequestContext, APIResponse } from '@playwright/test';
import { Property } from '../models/property';

export class PropertyApi {
    constructor(private request: APIRequestContext) {}

    public async createProperty(property: Property): Promise<APIResponse> {
        return await this.request.post(
            '/properties',
            {
                data: property
            }
        );
    }
    public async deleteProperty(identifier: string): Promise<APIResponse> {
    return await this.request.delete(`/properties/${identifier}`);
}
    public async getProperty(identifier: string): Promise<APIResponse> {
    return await this.request.get(`/properties/${identifier}`);
}
public async updateProperty(
    identifier: string,
    property: Property
): Promise<APIResponse> {
    return await this.request.put(
        `/properties/${identifier}`,
        {
            data: property
        }
    );
}
public async patchProperty(
    identifier: string,
    data: Partial<Property>
): Promise<APIResponse> {
    return await this.request.patch(
        `/properties/${identifier}`,
        {
            data
        }
    )};
}
