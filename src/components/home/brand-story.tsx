import { Sparkles, Building2 } from "lucide-react";

export function BrandStorySection() {
  return (
    <section className="bg-(--color-surface-container-lowest) py-[120px]">
      <div className="max-w-[1440px] mx-auto px-16 grid grid-cols-1 md:grid-cols-2 items-center gap-16 md:gap-32">
        <div className="order-2 md:order-1">
          <span className="text-label-caps text-(--color-secondary) mb-4 block">
            THE PHILOSOPHY
          </span>
          <h2 className="text-display-lg text-(--color-primary) mb-8 leading-tight">
            Crafting silence in a world of noise.
          </h2>
          <p className="text-body-lg text-(--color-on-surface-variant) mb-10 leading-relaxed">
            At AESTHETICA, we believe that the objects we surround ourselves
            with define our internal landscape. Our design process begins with a
            single question: what can we remove to reveal the essence? Each
            piece is a testament to the beauty of raw materials and the
            integrity of manual craft.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <Sparkles
                size={20}
                strokeWidth={1.5}
                className="text-(--color-primary) mt-1 flex-shrink-0"
              />
              <div>
                <h4 className="text-body-md font-semibold text-(--color-primary)">
                  Ethically Sourced
                </h4>
                <p className="text-body-md text-(--color-on-surface-variant)">
                  Traceable materials from sustainable European forests.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Building2
                size={20}
                strokeWidth={1.5}
                className="text-(--color-primary) mt-1 flex-shrink-0"
              />
              <div>
                <h4 className="text-body-md font-semibold text-(--color-primary)">
                  Architectural Integrity
                </h4>
                <p className="text-body-md text-(--color-on-surface-variant)">
                  Designed by award-winning residential architects.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 h-[600px] overflow-hidden ambient-shadow">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj-DzMlnEDYZK1uh-hctKhAWZt2kArK_T0OqCfdCEzXO3OVqRvoukPd0uCCINTHS4_C6okfT0G7zRfUQQbRoBTtrfQRlpyZZioLsp3Ph1oTX4zcWT0btZPY8XtjVSosA2sL4a9mHa7wLTYjtILOTpHSKooCtWLzAyL8wLTPZRAxo4UYA1me9Jonmx9XCAWhOpP3GZmM4DVsl15X486fXx7xd_1ph0K6fjTIX_MR3nx8v2RWsf-B3RTeAI-KlzkYT6jeUqLKbaRCAM"
            alt="Master woodworker crafting furniture by hand"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
