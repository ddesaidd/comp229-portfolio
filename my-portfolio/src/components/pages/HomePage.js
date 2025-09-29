// Home Page
const HomePage = ({ setCurrentPage }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
    <div className="max-w-4xl text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
        Welcome to My Portfolio
      </h1>
      <p className="text-xl md:text-2xl text-gray-700 mb-8">
        Building innovative solutions through creative problem-solving
      </p>
      <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mission Statement</h2>
        <p className="text-gray-600 leading-relaxed">
          Dedicated to creating exceptional web applications that solve real-world problems 
          and deliver outstanding user experiences. Committed to continuous learning and 
          staying at the forefront of web development technologies.
        </p>
      </div>
      <div className="space-x-4">
        <button
          onClick={() => setCurrentPage('About')}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Learn More About Me
        </button>
        <button
          onClick={() => setCurrentPage('Contact')}
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-blue-600"
        >
          Get In Touch
        </button>
      </div>
    </div>
  </div>
);
export default HomePage;