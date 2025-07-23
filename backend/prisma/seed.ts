import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    // Create Users
    const host = await prisma.user.create({
        data: {
            email: "host@example.com",
            password: "securepassword",
            full_name: "John Host",
            role: "HOST",
        },
    });

    const user = await prisma.user.create({
        data: {
            email: "user@example.com",
            password: "securepassword",
            full_name: "Alice Guest",
            role: "USER",
        },
    });

    // Create Property
    const property = await prisma.property.create({
        data: {
            title: "Cozy Apartment in Lagos",
            description:
                "A beautiful and cozy apartment in the heart of Lagos.",
            location: "Lagos, Nigeria",
            price_per_night: 120,
            bedrooms: 2,
            bathrooms: 1,
            area: 75,
            images: ["https://example.com/image1.jpg"],
            amenities: ["WiFi", "Air Conditioning"],
            host_id: host.id,
            max_guests: 4,
        },
    });

    // Create Booking
    const booking = await prisma.booking.create({
        data: {
            title: property.title,
            amenities: property.amenities,
            property_id: property.id,
            user_id: user.id,
            check_in: new Date("2025-08-01"),
            check_out: new Date("2025-08-05"),
            total_price: 480,
        },
    });

    // Create Payment
    await prisma.payment.create({
        data: {
            booking_id: booking.id,
            amount: 480,
            payment_method: "card",
            status: "paid",
        },
    });

    // Add a Review
    await prisma.review.create({
        data: {
            booking_id: booking.id,
            property_id: property.id,
            user_id: user.id,
            rating: 5,
            comment: "Fantastic stay! Highly recommend.",
        },
    });

    // Create a Wishlist
    await prisma.wishlist.create({
        data: {
            user_id: user.id,
            property_id: property.id,
        },
    });

    // Start a Conversation
    const conversation = await prisma.conversation.create({
        data: {
            property_id: property.id,
            user_id: user.id,
            agent_id: host.id,
        },
    });

    await prisma.message.create({
        data: {
            conversation_id: conversation.id,
            sender_id: user.id,
            content: "Hi, is this property available for next weekend?",
        },
    });

    console.log("✅ Seeding complete!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
