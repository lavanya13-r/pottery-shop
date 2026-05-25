export default function Navbar() {
  return (
    <nav className="bg-orange-900 text-white flex justify-between items-center px-8 py-4">

      <h1 className="text-3xl font-bold">
        MittiCraft
      </h1>

      <div className="flex gap-6 text-lg">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

    </nav>
  )
}