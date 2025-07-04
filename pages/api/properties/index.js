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
        if (req.method === 'GET') {
            try {
                const { minPrice, maxPrice, propertyType, bedrooms, bathrooms, location, status, } = req.query;
                let query = supabase_1.supabase.from('properties').select('*');
                if (minPrice) {
                    query = query.gte('price', minPrice);
                }
                if (maxPrice) {
                    query = query.lte('price', maxPrice);
                }
                if (propertyType) {
                    query = query.eq('property_type', propertyType);
                }
                if (bedrooms) {
                    query = query.gte('bedrooms', bedrooms);
                }
                if (bathrooms) {
                    query = query.gte('bathrooms', bathrooms);
                }
                if (location) {
                    query = query.ilike('location', `%${location}%`);
                }
                if (status) {
                    query = query.eq('status', status);
                }
                const { data, error } = yield query;
                if (error) {
                    throw error;
                }
                res.status(200).json(data);
            }
            catch (error) {
                console.error('Error fetching properties:', error);
                res.status(500).json({ error: 'Failed to fetch properties' });
            }
        }
        else if (req.method === 'POST') {
            try {
                const { title, description, price, location, bedrooms, bathrooms, area, propertyType, status, images, features, } = req.body;
                const { data: { user } } = yield supabase_1.supabase.auth.getUser();
                if (!user) {
                    return res.status(401).json({ error: 'Unauthorized' });
                }
                const { data, error } = yield supabase_1.supabase.from('properties').insert([
                    {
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
                        owner_id: user.id,
                    },
                ]).select();
                if (error) {
                    throw error;
                }
                res.status(201).json(data[0]);
            }
            catch (error) {
                console.error('Error creating property:', error);
                res.status(500).json({ error: 'Failed to create property' });
            }
        }
        else {
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    });
}
