function Navbar() {
  return (
    <nav className="flex flex-col md:flex-row items-center justify-between gap-3 px-3 md:px-8 py-4 bg-white shadow">

      <h1 className="text-2xl font-bold text-blue-700">
        VitalNest
      </h1>

      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm md:text-base text-gray-700">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/about">About</a>
        <a href="/login">Login</a>
      </div>

      <div className="text-2xl text-blue-700" title="Profile">
        👤
      </div>

    </nav>
  )
}

export default Navbar