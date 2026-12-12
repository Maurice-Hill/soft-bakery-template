
function ProductCard({product}) {

    return (
        <div
            className={`bg-cardsurface flex flex-col
border-2 border-neutral rounded-xl p-sm
 w-full h-full shadow-[6px_6px_0px_#3e130f]
 hover:rotate-0 transition-transform
${product.id % 2 ? 'rotate-[0.5deg]' : 'rotate-[-0.5deg]'}
            `}
        >
            <div className="relative w-full aspect-square overflow-hidden
 border-neutral rounded-lg border-2">
    <img
        className={`w-full h-full object-cover

contrast-[1.08] saturate-[0.95] sepia-[0.22] brightness-[1.08] hue-rotate-[-8deg]
`}
        src={product.img}
        alt={product.description}
    />

{/* Grain */}
  <div
    className="absolute inset-0 opacity-[0.08] pointer-events-none"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
    }}
  />
  {/* Vignette */}
  <div className="absolute inset-0 pointer-events-none"
    style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgba(62,19,15,0.15) 100%)' }}
  />

</div>

            <div className="flex flex-1 flex-col p-sm items-start gap-sm">

                <div className="flex flex-col   ">
                    <span className={`font-headline font-bold text-neutral text-h6
                    `}>
                        {product.name}
                    </span>
                    <p className="font-body font-semibold text-s text-neutral/70" > {product.tag} </p>
                    <span className="font-body font-semibold text-body text-neutral mt-xs"> ${product.price} </span>
                                  </div>
            </div>
        </div>
    );
}

export default ProductCard
