import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative h-[621px] w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv1ZGiLzK9PF2fC747kPCsfcsNOtIKpeyPP5F98h50-DXBGvCrbOOEOhkIzjUwYjJgwzWtWKNceBNMr-OQoTWwqRIslNEPMg1Uog2ND4D2tAupeUjCdVxMsIbbuTiKEFwd9ipk9YVuXPEoaVE1YpRCfjyxBYWCGPg8q4L_HRyl7pTMV8nOKu-4ZJwL-LTrcUUlk6waXpEAKd8S9G1B20TPcCnEd9N20Vq-HxRSsCxy_K-vTSeNzUs7872CVUSJGz-t8VyJb_rL-0w"
          alt="Minimalist sun-drenched living room with beige linen sectional sofa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end px-16 pb-[120px] max-w-[1440px] mx-auto">
        <div className="max-w-2xl">
          <span className="text-label-caps text-(--color-on-primary) mb-4 block">
            ESSENTIALS COLLECTION 2024
          </span>
          <h1 className="text-display-lg text-white mb-8">
            Poetry in Structure.
          </h1>
          <div className="flex gap-4">
            <Link
              href="/collections/all"
              className="px-10 py-4 bg-(--color-primary) text-(--color-on-primary) text-label-caps hover:opacity-90 transition-all"
            >
              SHOP THE LOOK
            </Link>
            <Link
              href="/collections/all"
              className="px-10 py-4 border border-white text-white text-label-caps hover:bg-white hover:text-(--color-primary) transition-all"
            >
              VIEW CATALOGUE
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
