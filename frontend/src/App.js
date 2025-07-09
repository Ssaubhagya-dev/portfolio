import React, { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Portfolio = () => {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [codeSnippets, setCodeSnippets] = useState([]);
  const [futureProjects, setFutureProjects] = useState([]);
  const [expandedProject, setExpandedProject] = useState(null);
  const [expandedFutureProject, setExpandedFutureProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, projectsRes, skillsRes, codeSnippetsRes, futureProjectsRes] = await Promise.all([
        axios.get(`${API}/profile`).catch(() => ({ data: null })),
        axios.get(`${API}/projects`).catch(() => ({ data: [] })),
        axios.get(`${API}/skills`).catch(() => ({ data: [] })),
        axios.get(`${API}/code-snippets`).catch(() => ({ data: [] })),
        axios.get(`${API}/future-projects`).catch(() => ({ data: [] }))
      ]);
      
      setProfile(profileRes.data);
      setProjects(projectsRes.data);
      setSkills(skillsRes.data);
      setCodeSnippets(codeSnippetsRes.data);
      setFutureProjects(futureProjectsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const Navigation = () => (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-slate-800">
            {profile?.name || 'Design Portfolio'}
          </div>
          <div className="flex space-x-8">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'code', label: 'Code' },
              { id: 'contact', label: 'Contact' },
              { id: 'admin', label: 'Admin' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );

  const HeroSection = () => (
    <section className="hero-section min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-slate-900/20"></div>
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          {profile?.name || 'Design Engineer'}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-blue-100">
          {profile?.tagline || 'I design precise, standards-compliant mechanical systems using CAD/CAM tools.'}
        </p>
        <div className="flex justify-center space-x-4">
          <button 
            onClick={() => setActiveSection('projects')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            View Projects
          </button>
          <button 
            onClick={() => setActiveSection('contact')}
            className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );

  const AboutSection = () => (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <p className="text-slate-600 mb-6">
                  {profile?.bio || 'Passionate design engineer with expertise in CAD/CAM systems, parametric modelling, and standards-compliant design. Experienced in creating precise mechanical systems that meet industry standards.'}
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Education</h3>
                    <p className="text-slate-600">
                      {profile?.education || 'Bachelor of Engineering in Mechanical Engineering'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Specialisations</h3>
                    <div className="flex flex-wrap gap-2">
                      {(profile?.specializations || ['CAD Design', 'GD&T', 'DFM', 'ISO Standards']).map((spec, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="profile-image-section">
              {profile?.photo ? (
                <img 
                  src={`${BACKEND_URL}/api${profile.photo}`} 
                  alt="Profile" 
                  className="w-full h-auto rounded-lg shadow-lg object-cover"
                />
              ) : (
                <div className="w-full h-80 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg flex items-center justify-center">
                  <div className="text-white text-6xl font-bold">
                    {profile?.name?.split(' ').map(n => n[0]).join('') || 'DE'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const ProjectsSection = () => (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Projects</h2>
        
        {/* Completed Projects */}
        <div className="max-w-6xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Completed Projects</h3>
          {projects.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl text-green-500 mb-4">✅</div>
              <p className="text-lg text-slate-600 mb-2">No completed projects yet</p>
              <p className="text-slate-500">Use the admin panel to add your finished projects</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map(project => (
                <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-l-4 border-green-500">
                  {project.images?.length > 0 && (
                    <img 
                      src={`${BACKEND_URL}/api${project.images[0]}`} 
                      alt={project.title}
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">COMPLETED</span>
                      <button 
                        onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
                      >
                        {expandedProject === project.id ? 'Show Less' : 'Show More'}
                      </button>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2 cursor-pointer hover:text-blue-600"
                        onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}>
                      {project.title}
                    </h3>
                    <p className="text-blue-600 font-semibold mb-2">{project.role}</p>
                    <p className="text-slate-600 mb-4">{project.summary}</p>
                    
                    {expandedProject === project.id && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-800 mb-2">Description:</h4>
                          <p className="text-slate-600 text-sm">{project.description}</p>
                        </div>
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-800 mb-2">Process:</h4>
                          <p className="text-slate-600 text-sm">{project.process}</p>
                        </div>
                        <div className="mb-4">
                          <h4 className="font-semibold text-slate-800 mb-2">Result:</h4>
                          <p className="text-slate-600 text-sm">{project.result}</p>
                        </div>
                        {project.standards && (
                          <div className="mb-4">
                            <h4 className="font-semibold text-slate-800 mb-2">Standards:</h4>
                            <p className="text-slate-600 text-sm">{project.standards}</p>
                          </div>
                        )}
                        {project.images?.length > 1 && (
                          <div className="mb-4">
                            <h4 className="font-semibold text-slate-800 mb-2">All Images:</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {project.images.map((image, index) => (
                                <img 
                                  key={index}
                                  src={`${BACKEND_URL}/api${image}`} 
                                  alt={`${project.title} - ${index + 1}`}
                                  className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-75"
                                  onClick={() => window.open(`${BACKEND_URL}/api${image}`, '_blank')}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tools_used?.map((tool, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                    {project.files?.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm text-slate-500 mb-2">Project Files:</p>
                        <div className="flex flex-wrap gap-2">
                          {project.files.map((file, index) => (
                            <a
                              key={index}
                              href={`${BACKEND_URL}/api${file}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm hover:bg-blue-200 transition-colors"
                            >
                              📄 File {index + 1}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Future/Ongoing Projects */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Future & Ongoing Projects</h3>
          {futureProjects.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl text-blue-500 mb-4">🚀</div>
              <p className="text-lg text-slate-600 mb-2">No future projects yet</p>
              <p className="text-slate-500">Use the admin panel to add projects you're planning or working on</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {futureProjects.map(project => (
                <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-l-4 border-blue-500">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'Planning' ? 'bg-yellow-100 text-yellow-800' :
                        project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        project.status === 'Testing' ? 'bg-purple-100 text-purple-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {project.status.toUpperCase()}
                      </span>
                      <div className="text-sm text-slate-500">
                        {project.progress_percentage}% Complete
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                        style={{width: `${project.progress_percentage}%`}}
                      ></div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                    <p className="text-slate-600 mb-4">{project.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-slate-800 mb-2">Goals:</h4>
                      <p className="text-slate-600 text-sm">{project.goals}</p>
                    </div>

                    {project.challenges && (
                      <div className="mb-4">
                        <h4 className="font-semibold text-slate-800 mb-2">Challenges:</h4>
                        <p className="text-slate-600 text-sm">{project.challenges}</p>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies?.map((tech, index) => (
                        <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.expected_completion && (
                      <div className="text-sm text-slate-500">
                        Expected completion: {project.expected_completion}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );

  const SkillsSection = () => {
    const skillCategories = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {});

    const defaultSkills = {
      'CAD Software': ['CadQuery', 'SolidWorks', 'Fusion 360', 'Onshape'],
      'Programming': ['Python', 'Parametric Modelling'],
      'Standards': ['GD&T', 'ISO 2768', 'DIN EN', 'ASME Y14.5'],
      'Analysis': ['FEA', 'CFD', 'Simulation'],
      'Manufacturing': ['CAM', 'DFM', 'Machining']
    };

    const displaySkills = Object.keys(skillCategories).length > 0 ? skillCategories : defaultSkills;

    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Skills & Tools</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(displaySkills).map(([category, skillList]) => (
              <div key={category} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">{category}</h3>
                <div className="space-y-3">
                  {Array.isArray(skillList) ? 
                    skillList.map((skill, index) => (
                      <div key={index} className="flex items-center">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      </div>
                    )) :
                    skillList.map((skill, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-slate-700">{skill.name}</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {skill.proficiency}
                        </span>
                      </div>
                    ))
                  }
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const CodeSnippetsSection = () => (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Code Snippets</h2>
        <div className="max-w-6xl mx-auto">
          {codeSnippets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl text-blue-400 mb-4">💻</div>
              <p className="text-xl text-slate-600 mb-4">No code snippets yet</p>
              <p className="text-slate-500">Use the admin panel to add your code examples</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-8">
                {codeSnippets.map(snippet => (
                  <div key={snippet.id} className="bg-slate-900 rounded-lg p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-white mb-2">{snippet.title}</h3>
                    <p className="text-gray-300 mb-4">{snippet.description}</p>
                    {snippet.project_context && (
                      <p className="text-blue-400 text-sm mb-4">🔗 {snippet.project_context}</p>
                    )}
                    <div className="bg-slate-800 rounded p-4 overflow-x-auto">
                      <pre className="text-sm text-green-400">
                        <code>{snippet.code}</code>
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <div className="bg-blue-50 rounded-lg p-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">Parametric Design Philosophy</h3>
                  <p className="text-slate-600 max-w-4xl mx-auto">
                    "Code-driven CAD allows for precise control over design parameters, enabling rapid iteration and 
                    optimisation. Every dimension, every feature, and every relationship can be mathematically defined 
                    and automatically updated. This approach ensures design consistency, reduces errors, and enables 
                    powerful automation workflows that traditional GUI-based CAD tools cannot match."
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );

  const ContactSection = () => (
    <section className="py-20 bg-slate-800 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">Contact & CV</h2>
        <div className="max-w-4xl mx-auto text-center">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3">
                  <span className="text-blue-400">📧</span>
                  <span>{profile?.email || 'your.email@example.com'}</span>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <span className="text-blue-400">💼</span>
                  <a 
                    href={profile?.linkedin || '#'} 
                    className="text-blue-400 hover:text-blue-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Download CV</h3>
              {profile?.resume ? (
                <a 
                  href={`${BACKEND_URL}/api${profile.resume}`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  📄 Download PDF CV
                </a>
              ) : (
                <p className="text-gray-400">CV will be available soon</p>
              )}
            </div>
          </div>
          <div className="mt-12 p-6 bg-slate-700 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Quick Upload Links</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="/upload.html" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colours"
              >
                📷 Upload Profile & CV
              </a>
              <a 
                href="/projects-upload.html" 
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colours"
              >
                🖼️ Upload Project Images
              </a>
              <a 
                href="/clean.html" 
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colours"
              >
                🗑️ Clean Database
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation />
      <div className="pt-20">
        {activeSection === 'home' && <HeroSection />}
        {activeSection === 'about' && <AboutSection />}
        {activeSection === 'projects' && <ProjectsSection />}
        {activeSection === 'skills' && <SkillsSection />}
        {activeSection === 'code' && <CodeSnippetsSection />}
        {activeSection === 'contact' && <ContactSection />}
        {activeSection === 'admin' && <AdminPanel />}
      </div>
    </div>
  );
};

export default Portfolio;