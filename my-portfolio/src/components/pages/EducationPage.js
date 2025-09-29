// Education Page
const EducationPage = () => {
  const education = [
    {
      id: 1,
      degree: "Software Engineering Technology",
      institution: "Centennial College",
      year: "2024 – Present",
      description: "Specializing in software development, databases, and web applications.",
    },
    {
      id: 2,
      degree: "High School Diploma",
      institution: "Pere Philip Lammarche",
      year: "2016 – 2023",
      description: "Graduated with focus on computer science, math, and technology.",
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Education & Qualifications</h1>

      <div className="space-y-6">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {edu.degree}
                </h3>
                <p className="text-lg text-blue-600 mb-2">{edu.institution}</p>
                <p className="text-gray-600 mb-3">{edu.description}</p>
              </div>
              <div className="bg-blue-100 px-4 py-2 rounded-lg ml-4">
                <p className="text-blue-800 font-semibold whitespace-nowrap">
                  {edu.year}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationPage;