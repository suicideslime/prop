// bookings/defaultBooking/bookingsData.ts

export const dummyBookings = [
    {
      id: "booking1",
      property: {
        id: "property_abc123",
        title: "Modern Apartment in City Center",
        images: [
          "https://source.unsplash.com/featured/?apartment",
        ],
        location: {
          city: "Lagos",
          country: "Nigeria",
        },
        description: "A beautiful, modern apartment in the heart of Lagos.",
        host: {
          name: "Jane Doe",
          avatar: "https://source.unsplash.com/featured/?woman,portrait"
        },
      },
      checkIn: "2024-07-10",
      checkOut: "2024-07-15",
      guests: 2,
      totalPrice: 600,
      status: "confirmed",
    },
    {
      id: "booking2",
      property: {
        id: "property_xyz789",
        title: "Cozy Beachfront Villa",
        images: [
          "https://source.unsplash.com/featured/?villa,beach",
        ],
        location: {
          city: "Accra",
          country: "Ghana",
        },
        description: "Relax in this beautiful villa right on the beach.",
        host: {
          name: "John Smith",
          avatar: "https://source.unsplash.com/featured/?man,portrait"
        },
      },
      checkIn: "2024-08-01",
      checkOut: "2024-08-07",
      guests: 4,
      totalPrice: 1200,
      status: "pending",
    },
    {
      id: "booking3",
      property: {
        id: "property_def456",
        title: "Rustic Mountain Cabin",
        images: [
          "https://source.unsplash.com/featured/?cabin,mountains",
        ],
        location: {
          city: "Nairobi",
          country: "Kenya",
        },
        description: "Escape to nature in this secluded mountain cabin.",
        host: {
          name: "Mary Johnson",
          avatar: "https://source.unsplash.com/featured/?woman,face"
        },
      },
      checkIn: "2024-09-12",
      checkOut: "2024-09-16",
      guests: 3,
      totalPrice: 900,
      status: "cancelled",
    },
  ];
  