"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const supabase_1 = require("../../../lib/supabase");
function handler(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { id } = req.query;
        if (req.method === 'GET') {
            try {
                const { data, error } = yield supabase_1.supabase
                    .from('properties')
                    .select('*')
                    .eq('id', id)
                    .single();
                console.log(data);
                if (error) {
                    throw error;
                }
                if (!data) {
                    return res.status(404).json({ error: 'Property not found' });
                }
                res.status(200).json(data);
            }
            catch (error) {
                console.error('Error fetching property:', error);
                res.status(500).json({ error: 'Failed to fetch property' });
            }
        }
        else if (req.method === 'PUT') {
            try {
                const { title, description, price, location, bedrooms, bathrooms, area, propertyType, status, images, features, } = req.body;
                const { data: { user } } = yield supabase_1.supabase.auth.getUser();
                if (!user) {
                    return res.status(401).json({ error: 'Unauthorized' });
                }
                // Check if user owns the property
                const { data: property } = yield supabase_1.supabase
                    .from('properties')
                    .select('owner_id')
                    .eq('id', id)
                    .single();
                if (!property) {
                    return res.status(404).json({ error: 'Property not found' });
                }
                if (property.owner_id !== user.id) {
                    return res.status(403).json({ error: 'Forbidden' });
                }
                const { data, error } = yield supabase_1.supabase
                    .from('properties')
                    .update({
                    title,
                    description,
                    price,
                    location,
                    bedrooms,
                    bathrooms,
                    area,
                    property_type: propertyType,
                    status,
                    images,
                    features,
                })
                    .eq('id', id)
                    .select()
                    .single();
                if (error) {
                    throw error;
                }
                res.status(200).json(data);
            }
            catch (error) {
                console.error('Error updating property:', error);
                res.status(500).json({ error: 'Failed to update property' });
            }
        }
        else if (req.method === 'DELETE') {
            try {
                const { data: { user } } = yield supabase_1.supabase.auth.getUser();
                if (!user) {
                    return res.status(401).json({ error: 'Unauthorized' });
                }
                // Check if user owns the property
                const { data: property } = yield supabase_1.supabase
                    .from('properties')
                    .select('owner_id')
                    .eq('id', id)
                    .single();
                if (!property) {
                    return res.status(404).json({ error: 'Property not found' });
                }
                if (property.owner_id !== user.id) {
                    return res.status(403).json({ error: 'Forbidden' });
                }
                const { error } = yield supabase_1.supabase
                    .from('properties')
                    .delete()
                    .eq('id', id);
                if (error) {
                    throw error;
                }
                res.status(204).end();
            }
            catch (error) {
                console.error('Error deleting property:', error);
                res.status(500).json({ error: 'Failed to delete property' });
            }
        }
        else {
            res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    });
}
