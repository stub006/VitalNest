function Card({ title, description }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-blue-800">
        {title}
      </h2>

      <p className="mt-3 text-gray-600">
        {description}
      </p>

      <button className="mt-4 px-4 py-2 bg-blue-700 text-white rounded-lg">
        Learn More
      </button>
    </div>
  )
}

export default Card