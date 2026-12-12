
function About() {
    return(
        <section id="about" className="bg-bg py-12 border-y-2 border-neutral ">
            <div className="max-w-[75rem] mx-auto flex flex-col px-6">
                <h2 className="heading text-h3 mb-0 leading-none italic"> My Story </h2>

          <hr className="border-neutral border-2 rounded-sm mb-xl" />

  <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <div className="lg:col-span-7 bg-cardsurface border-2 border-neutral rounded-xl p-lg md:p-xl shadow-[6px_6px_0px_#3e130f] flex flex-col gap-md font-body font-semibold text-body text-neutral leading-relaxed">
              <h3 className="heading text-h5 text-balance"> Hi! Welcome to my botique!</h3>
            <p>
              You name it, I bake it. Every cake is made from scratch to match
              your colors, theme, and guest list—down to the last border.
            </p>

            <p>
              Got a sketch or inspiration photo? Send it over. You talk directly to
              the person baking your cake, not a counter clerk.
            </p>

            <p>
              Starting from a blank slate works too. Tell me the occasion and a
              few flavors you like, and we&apos;ll land on a design before I
              preheat the oven.
            </p>
          </div>

          <dl className="lg:col-span-5 bg-cardsurface border-2 border-neutral rounded-xl p-lg shadow-[6px_6px_0px_#3e130f] flex flex-col gap-sm font-body text-body text-neutral">
            <div className="flex justify-between gap-md border-b border-neutral/20 pb-xs">
              <dt className="font-bold">How it&apos;s made</dt>
              <dd className="font-semibold text-right">From scratch, to order</dd>
            </div>
            <div className="flex justify-between gap-md border-b border-neutral/20 pb-xs">
              <dt className="font-bold">Lead time</dt>
              <dd className="font-semibold text-right">1–2 weeks ideal</dd>
            </div>
            <div className="flex justify-between gap-md">
              <dt className="font-bold">Fastest start</dt>
              <dd className="font-semibold text-right">
                <a href="#contact" className="text-accent hover:underline">
                  Call or send inspiration
                </a>
              </dd>
            </div>
          </dl>
        </div>            </div>
        </section>

    )
}

export default About
