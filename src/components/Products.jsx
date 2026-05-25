import products from '../data/products'
import ProductCard from './ProductCard'

export default function Products() {

  return (

    <section
      id="products"
      className="py-24 px-10 bg-[#f8f5f0]"
    >

      <h2 className="
        text-6xl
        font-bold
        text-center
        text-orange-900
        mb-16
      ">
        Our Products
      </h2>

      <div className="
        grid
        md:grid-cols-2
        lg:grid-cols-4
        gap-10
      ">

        {
          products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        }

      </div>

    </section>
  )
}