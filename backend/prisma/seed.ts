import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create test user
  const hashedPassword = await bcrypt.hash('TestPassword123!', 10);
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password: hashedPassword,
      full_name: 'Test User',
      role: 'user',
    },
  });

  // Create test property
  const property = await prisma.property.create({
    data: {
      title: 'Luxury Villa',
      description: 'Beautiful luxury villa with amazing views',
      location: 'Lagos, Nigeria',
      price_per_night: 150000,
      images: ['https://example.com/villa.jpg'],
      host_id: user.id,
      amenities: ['WiFi', 'Pool', 'Kitchen', 'Parking'],
      bedrooms: 4,
      bathrooms: 3,
      max_guests: 8,
      area: 350.0,
    },
  });

  console.log({ user, property });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 