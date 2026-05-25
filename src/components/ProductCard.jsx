export default function ProductCard({ product }) {

  const whatsappMessage =
    `Hello, I want to order ${product.name}`

  return (

    <div className="
      bg-white
      rounded-2xl
      shadow-lg
      overflow-hidden
      flex
      flex-col
      justify-between
      hover:scale-105
      transition
      duration-300
    ">

      <img
        src={product.image}
        alt={product.name}
        className="
          w-full
          h-72
          object-cover
        "
      />

      <div className="p-5 text-center flex flex-col flex-grow">

        <h2 className="
          text-3xl
          font-bold
          text-orange-900
          min-h-[80px]
          flex
          items-center
          justify-center
        ">
          {product.name}
        </h2>

        <p className="
          mt-3
          text-gray-600
          text-lg
          flex-grow
        ">
          {product.description}
        </p>

        <p className="
          mt-4
          text-4xl
          font-bold
          text-green-700
        ">
          ₹{product.price}
        </p>

        <a
          href={`https://api.whatsapp.com/send?phone=919121073523&text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          className="
            mt-6
            bg-green-600
            text-white
            py-3
            rounded-xl
            text-lg
            font-semibold
            hover:bg-green-700
          "
        >
          Order on WhatsApp
        </a>

      </div>

    </div>
  )
}