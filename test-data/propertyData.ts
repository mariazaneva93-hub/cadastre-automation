import { Property } from "../models/property";
import { generateIdentifier } from "../utils/dataGenerator";

export function generateProperty(): Property {
    return {
        identifier: generateIdentifier(),
        area: 350,
        ownerId: 2
    };
}