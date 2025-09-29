// Services Page
const ServicesPage = () => {
  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies",
      icon: "🌐"
    },
    {
      id: 2,
      title: "Mobile App Development",
      description: "Cross-platform mobile applications for iOS and Android",
      icon: "📱"
    },
    {
      id: 4,
      title: "API Development",
      description: "RESTful APIs and backend services for scalable applications",
      icon: "⚙️"
    },
    {
      id: 5,
      title: "Database Design",
      description: "Efficient database architecture and optimization",
      icon: "💾"
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Services</h1>
      <p className="text-gray-600 mb-8 text-lg">
        Services and skills I offer
      </p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ServicesPage;