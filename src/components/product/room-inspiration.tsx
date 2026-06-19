import Link from "next/link";

const ROOMS = [
  {
    label: "01. THE INDUSTRIAL LOFT",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvySU-AjPuH9mfSPCaNbOHSWuBzzFjefJKmy36Ml-W9GfiKQ0OCeFzdPIECz8DEV01dvNzHvoKVhAH13Fq2kc8_HOkvr9fWhCX4qVbAuR5g5j1U1-1u8eQsiO5gV0Ag6ds0CZKeLqqcNi3kh7vHXQm5WVFp_QZJgW0C_a3YZjvdkVb8PNFWgz-tZSCFQCJLaYIaywPjDAcsQiLvW2uF6s-_A3EXfB-PO7sQe5DvksFewM6lq50jJtphy7oJY37z4z78FO184b1_h4",
  },
  {
    label: "02. THE COASTAL RETREAT",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKVF_XlMuruu2n_vzRTCE_fJluj02A9gUvftoa1_saYkyEGsu3jLOAZ3eV2BekU8GkpJwUjGqTpxhpQtNKHmAWw9x9AMQ5yq2NgWFewZ5l5v9cbz67L0WNnyt7VDED-WL7VvnamL3lyUQ85eC9vcAKZzgmoB8bUGH0DE243GfX6jJn1nJ_GuPCquoFExuyENPSBGbecNTnqztddOUgUVOyoHXJ4nVuowcITklgDpeJlcmfS63uDZBzLE08hhd-q5SwDca_PaKRLZo",
  },
  {
    label: "03. THE MODERN ATELIER",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkVzi1g3LcQDS-MpuQO15PqfsMjG0Ur8GWhLAznIET-D4y3SC4-lnVm2p0avhzJWyNnW092CdABHcJ7w2rnel9QaqAqB8FYqoBK5I4xy8DT1TQaULdQfnnx8y-YFeUb4329xjnEJ0k-eWdb_3Auvl8Ma1dPpfQ3_FprMf2RguyqBliab2b54d93EnZpGsRxI8xGw5eQXrEl9ILCN3nyP2_PvgjGT51yu6C4TlAqYMabjsAD5_lN3lqBdJfviDgJdPrO3W8U1zh7xs",
  },
];

export function RoomInspiration() {
  return (
    <section className="mt-[120px] bg-(--color-surface-container-low) py-[120px]">
      <div className="max-w-[1440px] mx-auto px-16">
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="text-label-caps text-(--color-secondary) mb-4 tracking-widest">
              CURATED LIVING
            </p>
            <h2 className="text-headline-md text-(--color-primary)">
              Room Inspiration
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="text-label-caps text-(--color-primary) border-b border-(--color-primary) pb-1 hidden md:block hover:opacity-60 transition-opacity"
          >
            VIEW ALL SPACES
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROOMS.map((room, i) => (
            <div
              key={room.label}
              className={`space-y-4 group ${i === 1 ? "translate-y-8" : ""}`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={room.image}
                  alt={room.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <p className="text-label-caps text-(--color-primary)">{room.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
