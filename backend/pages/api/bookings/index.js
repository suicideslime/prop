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
                const { data: { user } } = yield supabase_1.supabase.auth.getUser();
                if (!user) {
                    return res.status(401).json({ error: 'Unauthorized' });
                }
                const { data, error } = yield supabase_1.supabase
                    .from('bookings')
                    .select(`
          *,
          properties (
            id,
            title,
            location,
            images
          )
        `)
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false });
                if (error) {
                    throw error;
                }
                res.status(200).json(data);
            }
            catch (error) {
                console.error('Error fetching bookings:', error);
                res.status(500).json({ error: 'Failed to fetch bookings' });
            }
        }
        else if (req.method === 'POST') {
            try {
                const { propertyId, startDate, endDate } = req.body;
                const { data: { user } } = yield supabase_1.supabase.auth.getUser();
                if (!user) {
                    return res.status(401).json({ error: 'Unauthorized' });
                }
                // Get property details to calculate total price
                const { data: property, error: propertyError } = yield supabase_1.supabase
                    .from('properties')
                    .select('price, status')
                    .eq('id', propertyId)
                    .single();
                if (propertyError) {
                    throw propertyError;
                }
                if (!property) {
                    return res.status(404).json({ error: 'Property not found' });
                }
                if (property.status !== 'available') {
                    return res.status(400).json({ error: 'Property is not available' });
                }
                // Calculate number of days
                const start = new Date(startDate);
                const end = new Date(endDate);
                const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
                const totalPrice = property.price * days;
                // Check for overlapping bookings
                const { data: overlappingBookings, error: overlapError } = yield supabase_1.supabase
                    .from('bookings')
                    .select('id')
                    .eq('property_id', propertyId)
                    .eq('status', 'confirmed')
                    .or(`start_date.lte.${endDate},end_date.gte.${startDate}`);
                if (overlapError) {
                    throw overlapError;
                }
                if (overlappingBookings && overlappingBookings.length > 0) {
                    return res.status(400).json({ error: 'Property is already booked for these dates' });
                }
                const { data, error } = yield supabase_1.supabase
                    .from('bookings')
                    .insert([
                    {
                        property_id: propertyId,
                        user_id: user.id,
                        start_date: startDate,
                        end_date: endDate,
                        status: 'pending',
                        total_price: totalPrice,
                    },
                ])
                    .select()
                    .single();
                if (error) {
                    throw error;
                }
                res.status(201).json(data);
            }
            catch (error) {
                console.error('Error creating booking:', error);
                res.status(500).json({ error: 'Failed to create booking' });
            }
        }
        else {
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    });
}
