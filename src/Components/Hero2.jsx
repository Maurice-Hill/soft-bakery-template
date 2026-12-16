import PlaceHolder from "../assets/Gallery-1.jpg";
import ValentineCake from "../assets/ValentineCake.jpg";
function Hero() {
  return (
    <section className="bg-accent py-16 px-6 border-b-2 border-neutral">
      <div className="max-w-[75rem] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

        {/* Left Column: Pure Typography & CTA */}
        <div className="flex flex-col items-start text-left gap-md">
          <span className="bg-bg text-neutral font-body font-bold text-s px-3 py-1 rounded-full border-2 border-neutral ">
            Custom Orders Open
          </span>

            <h1 className="font-headline text-h3 text-balance font-bold text-cardsurface leading-tight">
            Custom Cakes Baked for Your Big Moments.
          </h1>

            <h2 className="font-headline  text-h5 text-balance font-semibold text-secondary leading-snug">
            Handcrafted flavors, custom themes, and made-to-order designs for birthdays, weddings, and celebrations.
          </h2>

          <div className="flex flex-wrap gap-md pt-sm">
            <a
              href="#featured"
              className="cta-button-dark"
            >
              See Past Orders
            </a>
            <a
              href="#order"
              className="cta-button-light"
            >
              Start Custom Order
            </a>
          </div>
        </div>

        {/* Right Column: Framed Showcase Cake */}
        <div className="w-full max-w-[26rem] mx-auto lg:ml-auto">
            <div className="bg-cardsurface flex flex-col border-2 border-neutral rounded-xl p-sm shadow-hard-large rotate-[1.5deg]">
            <div className="relative w-full aspect-square overflow-hidden rounded-lg border-2 border-neutral">
              <img
                src={ValentineCake}
                alt="Custom three-tier birthday cake with butterfly accents"
                className="w-full h-full object-cover contrast-[1.08] saturate-[0.95] sepia-[0.22] brightness-[1.08] hue-rotate-[-8deg]"
              />
              {/* Grain */}
                {/*  <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://w3.org id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />
  */}
            </div>

            <div className="flex justify-between items-center pt-sm px-xs">
              <span className="font-headline font-bold text-neutral text-body">
                Featured Cake
              </span>
              <span className="font-body font-semibold text-s text-neutral/70">
                Made to Order
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
