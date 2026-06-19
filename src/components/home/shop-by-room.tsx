import Link from "next/link";

const ROOMS = [
  {
    label: "Living Room",
    href: "/collections/living-room",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqq1Z_DT2IiftDxoBI1XcTfbbl_mGuJSvL-1l-aT-ck5MwSP1o70TW6ikuB86bEFfaXjikUNG7Ric3OmYcVM0Qii4PXtJBph5QiIJIKa4HmkbhwMvXQAibw-0UBK3cVI1M9w8NSKfjaLMok5nDrbc-YJk7P1H9L1JNPPhbf6lS_S6jW-xvWLg3_rilTv2VE9euCaM2PlNIjUW9hKfI1NHrCGqp-6ldNa5SKSYSsXwf1rD0i4RKuZPynyfynTic6y_1XyAkgPpbTIk",
    colSpan: "md:col-span-8",
    rowSpan: "md:row-span-1",
  },
  {
    label: "Dining Room",
    href: "/collections/dining-room",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIf3UJDvjXq5jVBlasBUeDl8kWRO-qCMFDHSVwJBGWTv1MHM_fY-jamWzgdMizKWeeWrfBX8PjgZ5LauIcumOU-DWRyZzbnyAUlFR_iE3cLu3YoOjSSQ76v0HJFEF9mKWY3yYnl63cuItnmqZ9Us4LMyWZ7FfwcD0Xh_B4Y5zbTS9Qa9_9GDuZlzkNRjqdpy6SwiF99rS-E2hZNGCXLEAuBkDG6VmyuKnCUPVkbcGVRrolWmmXgRCyWc3HXbI8Ti-RfPQnmICw2QY",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-2",
  },
  {
    label: "Bedroom",
    href: "/collections/bedroom",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgDvoRdOY8KgNnaEYvkeOSnAa7khERGpC67icvr5w1svLheRrDlvTvd1P_t9ishzBOgbPvmiImayOr4HaSslKzFNSvGZ7p84he8I0x4VE1U9ewKhZu6VGDoWcz4baegqd2rJG_vFRoJ8n3r-M0UDTSguQaYKMiD9SJTdxQjZYU7NYRZ4tOPJPVDqqBtuRbMqYLfp0I9Jrh8m0B8M29jZJYaMlALN8kFV0Rb8VbgA4hjjKqloy41m98adRgvoBqayL0nhOQBkYY9po",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
  },
  {
    label: "Workspace",
    href: "/collections/workspace",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjAdmDCnBySBb3FwzVZctQyOLRxZffcn5-9PFNePp40F-yWuVyYrrHStgkmLUX7dsSWjZHnCTf-xaY-NMfye_3JkQkYJRgf9kYCMmt9oeyvhLPaPHRzprxaoRHPcDMKNDDUAVx4Jv3L1g1Kwx-kmQiASHOkkK6LQaAB88m3cI3wOY0yKo28K8e8mwMzHSrPISqR8wGWURGw8rjiiJgre_Rf8_F2Z9J5wK7fxlvhXPgApyj1IxmC9boGnOaxfvEeROlGar29Xfq4Og",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
  },
];

export function ShopByRoomSection() {
  return (
    <section className="py-[120px] px-16 max-w-[1440px] mx-auto">
      <div className="text-center mb-20">
        <span className="text-label-caps text-(--color-secondary) mb-2 block">
          EXPLORE BY SPACE
        </span>
        <h2 className="text-headline-md text-(--color-primary)">
          Curated Environments
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-6 h-auto md:h-[900px]">
        {ROOMS.map((room) => (
          <Link
            key={room.href}
            href={room.href}
            className={`${room.colSpan} ${room.rowSpan} relative group overflow-hidden cursor-pointer`}
          >
            <img
              src={room.image}
              alt={room.label}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-headline-md mb-2">{room.label}</h3>
              <p className="text-label-caps border-b border-white inline-block">
                SHOP COLLECTION
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
