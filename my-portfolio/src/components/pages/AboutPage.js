// About Page
const AboutPage = () => (
  <div className="max-w-4xl mx-auto px-4 py-12">
    <h1 className="text-4xl font-bold text-gray-900 mb-8">About Me</h1>
    
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">

        <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0 mx-auto">
       <img src="/git branch
.jpg" alt="Your Name" className="w-full h-full object-cover"/>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Deksan Said</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            I am a passionate web developer with expertise in creating dynamic and responsive 
            web applications. With a strong foundation in both frontend and backend technologies, 
            I strive to build solutions that are not only functional but also user-friendly and 
            visually appealing. My journey in software development has equipped me with problem-solving 
            skills and a keen eye for detail.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
            <p className="text-gray-700">
              <strong>Professional Focus:</strong> Web Application Development, Full Stack Development, 
              UI/UX Design
            </p>
          </div>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Download My Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  </div>
);
export default AboutPage;