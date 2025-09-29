import { Briefcase } from 'lucide-react';
// Projects Page
const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Restaurant Bill Calculator",
      description: "This is a basic C# console (or Windows Forms) application that simulates a restaurant billing system. The program reads menu items and their prices from an XML file, allows the user to select items and quantities, then calculates the total bill with optional taxes or service charges.",
      outcome: "Generates a clear restaurant bill by reading menu items from XML, calculating totals, and showing the final amount with tax/service charges.",
      image: "/project1.png"
    },
    {
      id: 2,
      title: "Bug Smasher Game",
      description: "game where butterflies move randomly across the screen, and the player must click them to earn points. Each butterfly caught increases the score, and as the score grows, the game becomes harder by adding more butterflies and making them move faster. This creates a fun challenge where the difficulty steadily increases the longer you play, testing both speed and accuracy.",
      outcome: "Provides an interactive game where players earn points by clicking moving butterflies, with speed and difficulty increasing as the score grows.",
      image: "/project2.png"
    },
    {
      id: 3,
      title: "Image Gallery Slideshow",
      description: "An Image Gallery Slideshow is a project that displays a set of images one by one, either automatically with a timer or manually using next/previous buttons, allowing users to easily browse through photos.",
      outcome:"Creates a smooth slideshow that lets users view and navigate through images automatically or with manual controls.",
      image: "/project3.png"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Projects</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
        <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
           <div className="h-48 w-full overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover"/>
           </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{project.description}</p>
              <div className="space-y-2">
                <p className="text-sm"><strong>Outcome:</strong> {project.outcome}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProjectsPage;