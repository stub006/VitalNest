import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="px-8 py-20 text-center bg-blue-50">
      <h1 className="text-4xl font-bold text-blue-800">
        Care for Your Loved Ones, Even From Afar.
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        Stay connected with your elderly family members through
        daily wellness check-ins, reminders and safety updates.
      </p>

      <Link
        to="/login"
        className="inline-block mt-8 px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800"
      >
        Get Started
      </Link>
    </section>
  )
}

export default Hero