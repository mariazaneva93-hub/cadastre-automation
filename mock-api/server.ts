
import express from "express";
import { Property } from "../models/property";

const app = express();

const properties = new Map<string, Property>();

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.put('/properties/:identifier', (req, res) => {
    const { identifier } = req.params;
    const { area } = req.body;

    const property = properties.get(identifier);

    // Проверка дали имотът съществува
    if (!property) {
        return res.status(404).json({
            message: 'Property not found'
        });
    }

    // Валидация на area
    if (typeof area !== 'number' || area <= 0) {
        return res.status(400).json({
            message: 'Area must be a positive number'
        });
    }

    // Обновяване на имота
    const updatedProperty: Property = {
        ...property,
        ...req.body
    };

    properties.set(identifier, updatedProperty);

    return res.status(200).json(updatedProperty);
});
 app.patch('/properties/:identifier', (req, res) => {
    const { identifier } = req.params;

    // 1. Проверка дали имотът съществува
    if (!properties.has(identifier)) {
        return res.status(404).send();
    }

    // 2. Валидация на area, ако е подадено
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

    // 3. Валидация на ownerId, ако е подадено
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

    // 4. Обновяване на имота
    const existingProperty = properties.get(identifier);

    const updatedProperty: Property = {
        ...existingProperty,
        ...req.body
    };

    properties.set(identifier, updatedProperty);

    return res.status(200).json(updatedProperty);
});
app.post('/properties', (req, res) => {
    const property: Property = req.body;

    if (
        typeof property.identifier !== 'string' ||
        property.identifier.trim() === ''
    ) {
        res.status(400).json({ error: 'Identifier is required' });
        return;
    }

    if (typeof property.area !== 'number' || property.area <= 0) {
        res.status(400).json({
            error: 'Area must be a positive number'
        });
        return;
    }

    if (
        typeof property.ownerId !== 'number' ||
        !Number.isInteger(property.ownerId) ||
        property.ownerId <= 0
    ) {
        res.status(400).json({
            error: 'OwnerId must be a positive integer'
        });
        return;
    }

    properties.set(property.identifier, property);

    res.status(201).json(property);
});

 app.delete('/properties/:identifier', (req, res) => {
  const { identifier } = req.params;

  if (!properties.has(identifier)) {
    return res.status(404).send();
  }

  properties.delete(identifier);

  return res.status(204).send();

});

app.get('/properties/:identifier', (req, res) => {
    const identifier = req.params.identifier;
    const property = properties.get(identifier);

    if (!property) {
        return res.status(404).json({
            message: 'Property not found'
        });
    }

    return res.json(property);
});

app.listen(3000);
