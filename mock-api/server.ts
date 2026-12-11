
import express from "express";
import { Property } from "../models/property";

const app = express();

const properties = new Map<string, Property>();

app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

// PUT - Update entire property
app.put('/properties/:identifier', (req, res) => {
    const { identifier } = req.params;
    const { area } = req.body;

    const property = properties.get(identifier);

    if (!property) {
        return res.status(404).json({
            message: 'Property not found'
        });
    }

    if (typeof area !== 'number' || area <= 0) {
        return res.status(400).json({
            message: 'Area must be a positive number'
        });
    }

    const updatedProperty: Property = {
        ...property,
        ...req.body
    };

    properties.set(identifier, updatedProperty);

    return res.status(200).json(updatedProperty);
});

// PATCH - Update selected property fields
app.patch('/properties/:identifier', (req, res) => {
    const { identifier } = req.params;

    if (!properties.has(identifier)) {
        return res.status(404).send();
    }

    if (
        req.body.area !== undefined &&
        (
            typeof req.body.area !== 'number' ||
            req.body.area <= 0
        )
    ) {
        return res.status(400).json({
            error: 'Area must be a positive number'
        });
    }

    if (
        req.body.ownerId !== undefined &&
        (
            typeof req.body.ownerId !== 'number' ||
            !Number.isInteger(req.body.ownerId) ||
            req.body.ownerId <= 0
        )
    ) {
        return res.status(400).json({
            error: 'OwnerId must be a positive integer'
        });
    }

    const existingProperty = properties.get(identifier);

    const updatedProperty: Property = {
        ...existingProperty,
        ...req.body
    };

    properties.set(identifier, updatedProperty);

    return res.status(200).json(updatedProperty);
});

// POST - Create property
app.post('/properties', (req, res) => {
    const property: Property = req.body;

    if (
        typeof property.identifier !== 'string' ||
        property.identifier.trim() === ''
    ) {
        return res.status(400).json({
            error: 'Identifier is required'
        });
    }

    if (typeof property.area !== 'number' || property.area <= 0) {
        return res.status(400).json({
            error: 'Area must be a positive number'
        });
    }

    if (
        typeof property.ownerId !== 'number' ||
        !Number.isInteger(property.ownerId) ||
        property.ownerId <= 0
    ) {
        return res.status(400).json({
            error: 'OwnerId must be a positive integer'
        });
    }

    properties.set(property.identifier, property);

    return res.status(201).json(property);
});

// DELETE - Delete property
app.delete('/properties/:identifier', (req, res) => {
    const { identifier } = req.params;

    if (!properties.has(identifier)) {
        return res.status(404).send();
    }

    properties.delete(identifier);

    return res.status(204).send();
});

// GET - Get property by identifier
app.get('/properties/:identifier', (req, res) => {
    const { identifier } = req.params;
    const property = properties.get(identifier);

    if (!property) {
        return res.status(404).json({
            message: 'Property not found'
        });
    }

    return res.status(200).json(property);
});

app.listen(3000);
