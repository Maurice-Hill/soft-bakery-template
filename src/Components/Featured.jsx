import products from "../Data/products.jsx"
import ProductCard from "./ProductCard.jsx"

function Featured() {
    return(
        <section id="featured" className="bg-secondary/80 py-12 ">
            <div className=" max-w-[75rem] px-6 mx-auto flex flex-col ">

                <h2 className="text-h3  text-neutral leading-none italic font-headline tracking-wide font-bold  mb-0">Past Custom Orders</h2>
          <hr className="border-neutral border-2 rounded-sm" />
                <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr  justify-center gap-2xl p-lg">


                        {products.map(product => (
                        <ProductCard key={product.id} product={product}/>
                    ))}

                </div>
        </div>
        </section>
    )
}

export default Featured
