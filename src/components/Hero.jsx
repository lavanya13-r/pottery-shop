export default function Hero() {
  return (
    <section
      id="home"
      className="bg-orange-100 min-h-screen flex flex-col justify-center items-center text-center px-6"
    >

      <h1 className="text-6xl font-bold text-orange-900 max-w-4xl leading-tight">
        Handmade Pottery Made With Tradition
      </h1>

      <p className="mt-6 text-xl text-gray-700 max-w-2xl">
        Beautiful eco-friendly clay products handcrafted by our family.
      </p>

      <a
        href="#products"
        className="mt-8 bg-orange-900 text-white px-8 py-4 rounded-xl text-lg"
      >
        Shop Now
      </a>

    </section>
  )
}