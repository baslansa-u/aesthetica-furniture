import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg(process.env.DATABASE_URL!);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient({ adapter } as any);

async function main() {
  console.log("🌱 Seeding database...");

  // Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "living-room" },
      update: {},
      create: {
        name: "Living Room",
        slug: "living-room",
        description:
          "Architectural seating and accent pieces for the contemporary living space.",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBqq1Z_DT2IiftDxoBI1XcTfbbl_mGuJSvL-1l-aT-ck5MwSP1o70TW6ikuB86bEFfaXjikUNG7Ric3OmYcVM0Qii4PXtJBph5QiIJIKa4HmkbhwMvXQAibw-0UBK3cVI1M9w8NSKfjaLMok5nDrbc-YJk7P1H9L1JNPPhbf6lS_S6jW-xvWLg3_rilTv2VE9euCaM2PlNIjUW9hKfI1NHrCGqp-6ldNa5SKSYSsXwf1rD0i4RKuZPynyfynTic6y_1XyAkgPpbTIk",
      },
    }),
    prisma.category.upsert({
      where: { slug: "dining-room" },
      update: {},
      create: {
        name: "Dining Room",
        slug: "dining-room",
        description:
          "Refined dining tables and chairs crafted for memorable gatherings.",
      },
    }),
    prisma.category.upsert({
      where: { slug: "bedroom" },
      update: {},
      create: {
        name: "Bedroom",
        slug: "bedroom",
        description:
          "Platform beds, nightstands, and dressers for the serene sanctuary.",
      },
    }),
    prisma.category.upsert({
      where: { slug: "lighting" },
      update: {},
      create: {
        name: "Lighting",
        slug: "lighting",
        description:
          "Sculptural floor lamps, pendants and table lights for every atmosphere.",
      },
    }),
    prisma.category.upsert({
      where: { slug: "tables" },
      update: {},
      create: {
        name: "Tables",
        slug: "tables",
        description:
          "Coffee tables, side tables, and consoles in marble and natural stone.",
      },
    }),
  ]);

  const [livingRoom, , , lighting, tables] = categories;

  const products = [
    {
      name: "The Oslo Modular Sofa",
      slug: "the-oslo-modular-sofa",
      description:
        "A sculptural masterpiece of modular design. Combines low-profile architectural lines with an unprecedented depth of comfort.",
      price: 4250,
      badge: "New Arrival",
      inStock: true,
      featured: true,
      categoryId: livingRoom.id,
      images: [
        {
          url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMw9ujiM7wzpLvaY9dXPGFk8BzAd27qpZootbkM7ENSV86CmIq2NffuVzOZ2e3qnDuMZQ8ii4fNsE7NG-GakrfyylOpC5Z6iepoOzVsggVyQdWR4jMEgkVEafCGLtC_7Yptxamy5B2GoRIZX5KEZZ47UeDcci73sFp2ZRPQKRNf0h91WRbV1ohTM_t-WeTRoll0QJTUUCb_bJBXWsaS3vMUJYi2nkQweWIpuHrj15-YNptjtQ5NjqMDJ9frDxi925PiUl9bRA76Lg",
          alt: "The Oslo Modular Sofa in ivory bouclé",
          position: 0,
        },
      ],
      variants: [
        { name: "Fabric", value: "Ivory Bouclé", color: "#F5F2ED" },
        { name: "Fabric", value: "Charcoal Linen", color: "#4A4A48" },
        { name: "Fabric", value: "Oatmeal Velvet", color: "#8D7B6D" },
        { name: "Fabric", value: "Midnight Suede", color: "#2C3E50" },
      ],
      dimensions: { width: '120"', depth: '42"', height: '28"', weight: "220 lbs" },
    },
    {
      name: "Aurelius Lounge Chair",
      slug: "aurelius-lounge-chair",
      description:
        "A modern charcoal gray lounge chair with sharp architectural lines and a slim metal frame.",
      price: 1850,
      badge: "New Arrival",
      inStock: true,
      featured: true,
      categoryId: livingRoom.id,
      images: [
        {
          url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxbHMPH6-uOfJxU7vIl-YmcfEOQ2Ggy0kov2f8f6c7iTvd6o-s1OGM6oRzPc8Kex_7QvMBk55kgvEy7IT_573YF7YLw2VKV2eyhrNhtw83MhisWZo6bUr19JQUa1L6iJI2wnogpOeYIfpXtmFivro5jTsDih2KkrlHsHpeMUBtMVnDaKT9rCBPCYk1vxrT6cO0M4Zn2sUgqkf5bwStaSy-1kHjHIRgmYnFysYpp7kJh4ms8rPKLgwoi--NbdyD77Z3HVfyg40D0nw",
          alt: "Aurelius Lounge Chair",
          position: 0,
        },
      ],
      variants: [
        { name: "Fabric", value: "Charcoal Velvet", color: "#1A1A1A" },
        { name: "Fabric", value: "Ivory Boucle", color: "#F5F2ED" },
      ],
      dimensions: { width: '26"', depth: '30"', height: '32"', weight: "40 lbs" },
    },
    {
      name: "Carrara Plinth Table",
      slug: "carrara-plinth-table",
      description:
        "A luxurious solid white marble coffee table with a bold cylindrical base.",
      price: 2400,
      badge: null,
      inStock: true,
      featured: false,
      categoryId: tables.id,
      images: [
        {
          url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6DcTTWC0vz1DFGikbWbDYVZ8geguGVaH9tLvykQvDuulINn5SjqXYZfOqxlh08fE4nsyTmmWOqjoSPGACxg398jgHtdjg6W6qscjPhZKsVEwqiwvqttU08lOnES62jfxNnjWybr5taoUueEcO3WQz5zLUNFaUIZYwxOqieg5YiD0YDcCsPG8rYCpMaPbHta7B_YVQ1KTgnlZu6xsYdxL-0j4kfD4OhPmTYQNGxeWXPP4G74dw5uF0Bd7sFk-OlWsYt9BXEOQp4Gg",
          alt: "Carrara Plinth Table",
          position: 0,
        },
      ],
      variants: [
        { name: "Finish", value: "Honed Marble", color: "#F5F5F0" },
      ],
      dimensions: { width: '48"', depth: '24"', height: '16"', weight: "120 lbs" },
    },
    {
      name: "Nomad Floor Lamp",
      slug: "nomad-floor-lamp",
      description:
        "A floor lamp with a slender matte black stem and an oversized linen drum shade.",
      price: 890,
      badge: null,
      inStock: true,
      featured: false,
      categoryId: lighting.id,
      images: [
        {
          url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfdhTULDrb5rFOZAGTXrZ1lM1_kxCQ19xPFEq7JU_OnyfWckiTpZG3cP_9ELAMDdFspSi6cd7lLyfoVo9WEIbAdFnVEyCjXdBvv1wnJhdw4Vx4c8JBf_i1AiL4XrkpdP8xcbplTQPJLqO5WvCeKpnQZpwT2iXUrR69AZzeilqyAdB5AabhCP7cLDWlk8419geB-4Jg7-EXHyxFcYhM76ZGv8QUizL2CipOu_00NDQ1lLIJpgGn60_nO5Bkf1qI0fgTbndm_ZZf2zc",
          alt: "Nomad Floor Lamp",
          position: 0,
        },
      ],
      variants: [
        { name: "Finish", value: "Matte Black / Linen", color: "#1A1A1A" },
      ],
      dimensions: { width: '18"', depth: '18"', height: '62"', weight: "12 lbs" },
    },
    {
      name: "Atelier Sectional",
      slug: "atelier-sectional",
      description:
        "A sprawling, low-profile modular sectional sofa in rich tobacco-colored Italian leather.",
      price: 7400,
      badge: "Bestseller",
      inStock: true,
      featured: true,
      categoryId: livingRoom.id,
      images: [
        {
          url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5EWSqE7kDxZPry6naTRHlqL0sTOmI3wKXY965SvG97ZDyTuhq2gkbcLRQBxH47K7sqOUiPCnZH6DCJtHQ1sdWQFz0p6jm5xbFtK8sK1YB2TUjTZPWPWPsmGlz6Y59C8x2JdXullvyRZQwQs1V6vguUzrtr8ne33DPa8sZLHVji-k82SNL7lc98LaWUiDjwbmSCv8_UynxOJxqbKC1dfDouJFr3GCQufEmpg1oWeqy9m3GIuMYVa5zao8VVohIMqVTRhwUXRY7Ggs",
          alt: "Atelier Sectional in Tobacco Leather",
          position: 0,
        },
      ],
      variants: [
        { name: "Fabric", value: "Full-Grain Leather Tobacco", color: "#8B4513" },
        { name: "Fabric", value: "Full-Grain Leather Black", color: "#1A1A1A" },
      ],
      dimensions: { width: '144"', depth: '45"', height: '30"', weight: "380 lbs" },
    },
  ];

  for (const productData of products) {
    const { images, variants, dimensions, ...data } = productData;

    await prisma.product.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        images: { create: images },
        variants: { create: variants },
        dimensions: dimensions ? { create: dimensions } : undefined,
      },
    });
  }

  // Admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@aesthetica.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@aesthetica.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
