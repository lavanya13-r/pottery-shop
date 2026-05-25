export default function Contact() {

  return (

    <section
      id="contact"
      className="
        py-24
        text-center
        bg-white
      "
    >

      <h2 className="
        text-6xl
        font-bold
        text-orange-900
        mb-8
      ">
        Contact Us
      </h2>

      <p className="
        text-3xl
        text-gray-700
      ">
        Phone: +91 9121073523
      </p>

      <a
        href="https://api.whatsapp.com/send?phone=919121073523"
        target="_blank"
        rel="noreferrer"
        className="
          inline-block
          mt-10
          bg-green-600
          text-white
          px-10
          py-4
          rounded-xl
          text-2xl
          hover:bg-green-700
        "
      >
        Chat on WhatsApp
      </a>

    </section>
  )
}