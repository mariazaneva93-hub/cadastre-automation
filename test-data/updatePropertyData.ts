import { Property } from '../models/property';

export function generateUpdateProperty(identifier: string): Property {
    return {
        identifier,
        area: 500,
        ownerId: 2,
    };
}
