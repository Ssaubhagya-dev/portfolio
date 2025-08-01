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
  const [guiProjects, setGuiProjects] = useState([]);
  const [expandedProject, setExpandedProject] = useState(null);
  const [expandedFutureProject, setExpandedFutureProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, projectsRes, skillsRes, codeSnippetsRes, futureProjectsRes, guiProjectsRes] = await Promise.all([
        axios.get(`${API}/profile`).catch(() => ({ data: null })),
        axios.get(`${API}/projects`).catch(() => ({ data: [] })),
        axios.get(`${API}/skills`).catch(() => ({ data: [] })),
        axios.get(`${API}/code-snippets`).catch(() => ({ data: [] })),
        axios.get(`${API}/future-projects`).catch(() => ({ data: [] })),
        axios.get(`${API}/gui-projects`).catch(() => ({ data: [] }))
      ]);
      
      setProfile(profileRes.data);
      setProjects(projectsRes.data);
      setSkills(skillsRes.data);
      setCodeSnippets(codeSnippetsRes.data);
      setFutureProjects(futureProjectsRes.data);
      setGuiProjects(guiProjectsRes.data);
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
        
        {/* GUI Modelling Projects */}
        <div className="max-w-6xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">GUI Modelling</h3>
          {guiProjects.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl text-blue-500 mb-4">🖥️</div>
              <p className="text-lg text-slate-600 mb-2">No GUI modelling projects yet</p>
              <p className="text-slate-500">Use the admin panel to add your GUI-based CAD projects</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {guiProjects.map(project => (
                <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-l-4 border-blue-500">
                  {project.images?.length > 0 && (
                    <img 
                      src={`${BACKEND_URL}/api${project.images[0]}`} 
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold">GUI MODELLING</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                    <p className="text-slate-600 mb-4">{project.description}</p>
                    
                    {project.videos?.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm text-slate-500 mb-2">Project Videos:</p>
                        <div className="space-y-2">
                          {project.videos.map((video, index) => (
                            <video 
                              key={index}
                              src={`${BACKEND_URL}/api${video}`}
                              controls
                              className="w-full h-32 rounded"
                            >
                              Your browser does not support the video tag.
                            </video>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {project.images?.length > 1 && (
                      <div className="mt-4">
                        <p className="text-sm text-slate-500 mb-2">Additional Images:</p>
                        <div className="grid grid-cols-2 gap-2">
                          {project.images.slice(1).map((image, index) => (
                            <img 
                              key={index + 1}
                              src={`${BACKEND_URL}/api${image}`} 
                              alt={`${project.title} - ${index + 2}`}
                              className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
                              onClick={() => window.open(`${BACKEND_URL}/api${image}`, '_blank')}
                            />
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

        {/* Code Driven Modelling Projects */}
        <div className="max-w-6xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Code Driven Modelling</h3>
          {projects.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl text-green-500 mb-4">💻</div>
              <p className="text-lg text-slate-600 mb-2">No code driven projects yet</p>
              <p className="text-slate-500">Use the admin panel to add your code-based CAD projects</p>
            </div>
          ) : (
            <div className="space-y-6">
              {projects.map(project => (
                <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-l-4 border-green-500">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        {project.images?.length > 0 && (
                          <img 
                            src={`${BACKEND_URL}/api${project.images[0]}`} 
                            alt={project.title}
                            className="w-20 h-20 object-cover rounded cursor-pointer"
                            onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                          />
                        )}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">CODE DRIVEN</span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-800 mb-1 cursor-pointer hover:text-blue-600"
                              onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}>
                            {project.title}
                          </h3>
                          <p className="text-blue-600 font-semibold text-sm">{project.role}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                        className="text-blue-600 hover:text-blue-800 font-semibold px-4 py-2 rounded hover:bg-blue-50"
                      >
                        {expandedProject === project.id ? 'Show Less ▲' : 'Show More ▼'}
                      </button>
                    </div>
                    
                    <p className="text-slate-600 mb-4">{project.summary}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tools_used?.map((tool, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                    
                    {expandedProject === project.id && (
                      <div className="mt-6 border-t pt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-slate-800 mb-3">Project Details</h4>
                            <div className="space-y-4">
                              <div>
                                <h5 className="font-semibold text-slate-700 mb-2">Description:</h5>
                                <p className="text-slate-600 text-sm">{project.description}</p>
                              </div>
                              <div>
                                <h5 className="font-semibold text-slate-700 mb-2">Process:</h5>
                                <p className="text-slate-600 text-sm">{project.process}</p>
                              </div>
                              <div>
                                <h5 className="font-semibold text-slate-700 mb-2">Result:</h5>
                                <p className="text-slate-600 text-sm">{project.result}</p>
                              </div>
                              {project.standards && (
                                <div>
                                  <h5 className="font-semibold text-slate-700 mb-2">Standards:</h5>
                                  <p className="text-slate-600 text-sm">{project.standards}</p>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div>
                            {project.images?.length > 1 && (
                              <div className="mb-4">
                                <h5 className="font-semibold text-slate-700 mb-3">Project Images:</h5>
                                <div className="grid grid-cols-2 gap-3">
                                  {project.images.map((image, index) => (
                                    <img 
                                      key={index}
                                      src={`${BACKEND_URL}/api${image}`} 
                                      alt={`${project.title} - ${index + 1}`}
                                      className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
                                      onClick={() => window.open(`${BACKEND_URL}/api${image}`, '_blank')}
                                    />
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {project.files?.length > 0 && (
                              <div>
                                <h5 className="font-semibold text-slate-700 mb-3">Project Files:</h5>
                                <div className="flex flex-wrap gap-2">
                                  {project.files.map((file, index) => (
                                    <a
                                      key={index}
                                      href={`${BACKEND_URL}/api${file}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="bg-blue-100 text-blue-800 px-3 py-2 rounded text-sm hover:bg-blue-200 transition-colours flex items-center gap-1"
                                    >
                                      📄 File {index + 1}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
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

    // Define standard categories that should always show
    const standardCategories = {
      'CAD Software': [],
      'Programming': [],
      'Standards': [],
      'Analysis': [],
      'Manufacturing': []
    };

    // Merge with actual skills, keeping standard categories
    const displayCategories = { ...standardCategories, ...skillCategories };

    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Skills & Tools</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(displayCategories).map(([category, skillList]) => (
              <div key={category} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">{category}</h3>
                <div className="space-y-3">
                  {skillList.length === 0 ? (
                    <p className="text-slate-400 text-sm italic">No skills added yet</p>
                  ) : (
                    skillList.map((skill, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-slate-700">{skill.name}</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {skill.proficiency}
                        </span>
                      </div>
                    ))
                  )}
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

  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const ADMIN_PASSWORD = 'admin'; // Simple password - you can change this

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAdminAuthenticated(true);
      setAdminPassword('');
    } else {
      alert('Incorrect password. Access denied.');
      setAdminPassword('');
    }
  };

  const AdminPanel = () => {
    const [adminSection, setAdminSection] = useState('profile');
    const [profileForm, setProfileForm] = useState({
      name: '',
      tagline: '',
      bio: '',
      education: '',
      specializations: [],
      email: '',
      linkedin: ''
    });
    const [projectForm, setProjectForm] = useState({
      title: '',
      description: '',
      role: '',
      tools_used: [],
      summary: '',
      process: '',
      result: '',
      standards: ''
    });
    const [futureProjectForm, setFutureProjectForm] = useState({
      title: '',
      description: '',
      status: 'Planning',
      expected_completion: '',
      technologies: [],
      goals: '',
      challenges: '',
      progress_percentage: 0
    });
    const [codeSnippetForm, setCodeSnippetForm] = useState({
      title: '',
      description: '',
      code: '',
      language: 'python',
      project_context: ''
    });
    const [guiProjectForm, setGuiProjectForm] = useState({
      title: '',
      description: ''
    });
    const [skillForm, setSkillForm] = useState({
      category: '',
      name: '',
      proficiency: 'Intermediate'
    });

    useEffect(() => {
      if (profile) {
        setProfileForm({
          name: profile.name || '',
          tagline: profile.tagline || '',
          bio: profile.bio || '',
          education: profile.education || '',
          specializations: profile.specializations || [],
          email: profile.email || '',
          linkedin: profile.linkedin || ''
        });
      }
    }, [profile]);

    const handleProfileSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.put(`${API}/profile`, profileForm);
        alert('Profile updated successfully!');
        fetchData();
      } catch (error) {
        console.error('Error updating profile:', error);
        alert('Error updating profile');
      }
    };

    const handleProjectSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post(`${API}/projects`, projectForm);
        alert('Project created successfully!');
        setProjectForm({
          title: '',
          description: '',
          role: '',
          tools_used: [],
          summary: '',
          process: '',
          result: '',
          standards: ''
        });
        fetchData();
      } catch (error) {
        console.error('Error creating project:', error);
        alert('Error creating project');
      }
    };

    const handleFutureProjectSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post(`${API}/future-projects`, futureProjectForm);
        alert('Future project created successfully!');
        setFutureProjectForm({
          title: '',
          description: '',
          status: 'Planning',
          expected_completion: '',
          technologies: [],
          goals: '',
          challenges: '',
          progress_percentage: 0
        });
        fetchData();
      } catch (error) {
        console.error('Error creating future project:', error);
        alert('Error creating future project');
      }
    };

    const handleCodeSnippetSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post(`${API}/code-snippets`, codeSnippetForm);
        alert('Code snippet created successfully!');
        setCodeSnippetForm({
          title: '',
          description: '',
          code: '',
          language: 'python',
          project_context: ''
        });
        fetchData();
      } catch (error) {
        console.error('Error creating code snippet:', error);
        alert('Error creating code snippet');
      }
    };

    const handleGUIProjectSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post(`${API}/gui-projects`, guiProjectForm);
        alert('GUI project created successfully!');
        setGuiProjectForm({
          title: '',
          description: ''
        });
        fetchData();
      } catch (error) {
        console.error('Error creating GUI project:', error);
        alert('Error creating GUI project');
      }
    };

    const handleSkillSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post(`${API}/skills`, skillForm);
        alert('Skill added successfully!');
        setSkillForm({
          category: '',
          name: '',
          proficiency: 'Intermediate'
        });
        fetchData();
      } catch (error) {
        console.error('Error creating skill:', error);
        alert('Error creating skill');
      }
    };

    return (
      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Content Management</h2>
          
          {!isAdminAuthenticated ? (
            // Login Form
            <div className="max-w-md mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🔒</div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Admin Access Required</h3>
                  <p className="text-slate-600">Please enter the admin password to continue</p>
                </div>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Password</label>
                    <input
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="Enter admin password"
                      maxLength="50"
                      autoComplete="off"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colours"
                  >
                    Access Admin Panel
                  </button>
                </form>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-800 text-sm">
                    🛡️ <strong>Security Notice:</strong> This admin panel is password-protected to prevent unauthorised access to your portfolio content management.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            // Admin Panel Content (only shown after authentication)
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-8">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'profile', label: 'Personal Details' },
                    { id: 'gui-projects', label: 'GUI Projects' },
                    { id: 'projects', label: 'Code Projects' },
                    { id: 'future-projects', label: 'Future Projects' },
                    { id: 'skills', label: 'Skills' },
                    { id: 'code', label: 'Code Snippets' }
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setAdminSection(item.id)}
                      className={`px-6 py-3 rounded-lg font-semibold transition-colours ${
                        adminSection === item.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-slate-600 hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setIsAdminAuthenticated(false);
                    setAdminSection('profile');
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colours"
                >
                  🚪 Logout
                </button>
              </div>

            {/* Profile Section */}
            {adminSection === 'profile' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Personal & Profile Information</h3>
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Full Name</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Email Address</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Professional Tagline (Home Page)</label>
                    <input
                      type="text"
                      value={profileForm.tagline}
                      onChange={(e) => setProfileForm({...profileForm, tagline: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="I design precise, standards-compliant mechanical systems using CAD/CAM tools."
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Professional Bio (About Section)</label>
                    <textarea
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({...profileForm, bio: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="4"
                      placeholder="Tell us about your background, experience, and passion for design..."
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Education</label>
                    <input
                      type="text"
                      value={profileForm.education}
                      onChange={(e) => setProfileForm({...profileForm, education: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Bachelor of Engineering in Mechanical Engineering"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={profileForm.linkedin}
                      onChange={(e) => setProfileForm({...profileForm, linkedin: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://linkedin.com/in/your-profile"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Specialisations (comma-separated)</label>
                    <input
                      type="text"
                      value={profileForm.specializations.join(', ')}
                      onChange={(e) => setProfileForm({...profileForm, specializations: e.target.value.split(', ').filter(s => s.trim())})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CAD Design, GD&T, DFM, ISO Standards"
                    />
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-blue-800 text-sm">
                      📸 <strong>Profile Photo & CV:</strong> Use the <a href="/upload.html" className="underline">Upload Page</a> to add your profile photo and CV.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colours"
                  >
                    Update Profile Information
                  </button>
                </form>
              </div>
            )}

            {/* GUI Projects Section */}
            {adminSection === 'gui-projects' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add GUI Modelling Project</h3>
                <form onSubmit={handleGUIProjectSubmit} className="space-y-6">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Title</label>
                    <input
                      type="text"
                      value={guiProjectForm.title}
                      onChange={(e) => setGuiProjectForm({...guiProjectForm, title: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Automotive Component Design"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Description</label>
                    <textarea
                      value={guiProjectForm.description}
                      onChange={(e) => setGuiProjectForm({...guiProjectForm, description: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="6"
                      placeholder="Describe your GUI-based CAD project, the tools used, design process, and outcomes..."
                      required
                    />
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-blue-800 text-sm">
                      📸 <strong>Images & Videos:</strong> After creating this project, you'll be able to upload images and videos for it on a separate upload page.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colours"
                  >
                    Create GUI Project
                  </button>
                </form>
                
                <div className="mt-12">
                  <h4 className="text-xl font-bold text-slate-800 mb-4">Existing GUI Projects</h4>
                  {guiProjects.length === 0 ? (
                    <p className="text-slate-500">No GUI projects yet. Add your first GUI project above!</p>
                  ) : (
                    <div className="space-y-4">
                      {guiProjects.map(project => (
                        <div key={project.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-semibold text-slate-800">{project.title}</h5>
                            <button
                              onClick={async () => {
                                if (confirm('Are you sure you want to delete this GUI project?')) {
                                  try {
                                    await axios.delete(`${API}/gui-projects/${project.id}`);
                                    fetchData();
                                  } catch (error) {
                                    console.error('Error deleting GUI project:', error);
                                  }
                                }
                              }}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                          <p className="text-slate-600 text-sm mb-2">{project.description.substring(0, 150)}...</p>
                          <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span>{project.images?.length || 0} images</span>
                            <span>{project.videos?.length || 0} videos</span>
                            <span>Created: {new Date(project.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Projects Section */}
            {adminSection === 'projects' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add New Completed Project</h3>
                <form onSubmit={handleProjectSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Project Title</label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Parametric Bearing Housing"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Your Role</label>
                      <input
                        type="text"
                        value={projectForm.role}
                        onChange={(e) => setProjectForm({...projectForm, role: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Lead Design Engineer"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Tools Used (comma-separated)</label>
                    <input
                      type="text"
                      value={projectForm.tools_used.join(', ')}
                      onChange={(e) => setProjectForm({...projectForm, tools_used: e.target.value.split(', ').filter(s => s.trim())})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CadQuery, Python, SolidWorks"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Summary</label>
                    <textarea
                      value={projectForm.summary}
                      onChange={(e) => setProjectForm({...projectForm, summary: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Brief overview of the project and its objectives..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Design Process</label>
                    <textarea
                      value={projectForm.process}
                      onChange={(e) => setProjectForm({...projectForm, process: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Describe your design process and methodology..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Result</label>
                    <textarea
                      value={projectForm.result}
                      onChange={(e) => setProjectForm({...projectForm, result: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="What was achieved and the impact of the project..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Standards Followed (Optional)</label>
                    <input
                      type="text"
                      value={projectForm.standards}
                      onChange={(e) => setProjectForm({...projectForm, standards: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="ISO 2768, DIN EN, ASME Y14.5"
                    />
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-green-800 text-sm">
                      🖼️ <strong>Project Images:</strong> After creating this project, use the <a href="/projects-upload.html" className="underline">Project Images Upload</a> to add images.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colours"
                  >
                    Create Project
                  </button>
                </form>
              </div>
            )}

            {/* Future Projects Section */}
            {adminSection === 'future-projects' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add Future/Ongoing Project</h3>
                <form onSubmit={handleFutureProjectSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Project Title</label>
                      <input
                        type="text"
                        value={futureProjectForm.title}
                        onChange={(e) => setFutureProjectForm({...futureProjectForm, title: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Automated Assembly Robot"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Current Status</label>
                      <select
                        value={futureProjectForm.status}
                        onChange={(e) => setFutureProjectForm({...futureProjectForm, status: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Planning">Planning</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Testing">Testing</option>
                        <option value="Near Completion">Near Completion</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Expected Completion</label>
                      <input
                        type="text"
                        value={futureProjectForm.expected_completion}
                        onChange={(e) => setFutureProjectForm({...futureProjectForm, expected_completion: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Q2 2024, Summer 2024"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Progress Percentage</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={futureProjectForm.progress_percentage}
                        onChange={(e) => setFutureProjectForm({...futureProjectForm, progress_percentage: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Description</label>
                    <textarea
                      value={futureProjectForm.description}
                      onChange={(e) => setFutureProjectForm({...futureProjectForm, description: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Brief overview of what you're building..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Technologies/Tools (comma-separated)</label>
                    <input
                      type="text"
                      value={futureProjectForm.technologies.join(', ')}
                      onChange={(e) => setFutureProjectForm({...futureProjectForm, technologies: e.target.value.split(', ').filter(s => s.trim())})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CadQuery, Python, Arduino, Raspberry Pi"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Goals</label>
                    <textarea
                      value={futureProjectForm.goals}
                      onChange={(e) => setFutureProjectForm({...futureProjectForm, goals: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="What do you aim to achieve with this project?"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Challenges (Optional)</label>
                    <textarea
                      value={futureProjectForm.challenges}
                      onChange={(e) => setFutureProjectForm({...futureProjectForm, challenges: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="What challenges are you facing or expect to face?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colours"
                  >
                    Add Future Project
                  </button>
                </form>
              </div>
            )}

            {/* Skills Section */}
            {adminSection === 'skills' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Manage Skills</h3>
                <form onSubmit={handleSkillSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Category</label>
                      <select
                        value={skillForm.category}
                        onChange={(e) => setSkillForm({...skillForm, category: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Select Category</option>
                        <option value="CAD Software">CAD Software</option>
                        <option value="Programming">Programming</option>
                        <option value="Standards">Standards</option>
                        <option value="Analysis">Analysis</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Skill Name</label>
                      <input
                        type="text"
                        value={skillForm.name}
                        onChange={(e) => setSkillForm({...skillForm, name: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., CadQuery, Python, GD&T"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Proficiency</label>
                      <select
                        value={skillForm.proficiency}
                        onChange={(e) => setSkillForm({...skillForm, proficiency: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Expert">Expert</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colours"
                  >
                    Add Skill
                  </button>
                </form>

                <div className="mt-8">
                  <h4 className="text-xl font-bold text-slate-800 mb-4">Current Skills</h4>
                  {skills.length === 0 ? (
                    <p className="text-slate-500">No skills added yet. Add your first skill above!</p>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(skills.reduce((acc, skill) => {
                        if (!acc[skill.category]) acc[skill.category] = [];
                        acc[skill.category].push(skill);
                        return acc;
                      }, {})).map(([category, categorySkills]) => (
                        <div key={category} className="border rounded-lg p-4 bg-gray-50">
                          <h5 className="font-semibold text-slate-800 mb-2">{category}</h5>
                          <div className="flex flex-wrap gap-2">
                            {categorySkills.map(skill => (
                              <div key={skill.id} className="flex items-center gap-2 bg-white px-3 py-1 rounded border">
                                <span className="text-sm">{skill.name}</span>
                                <span className="text-xs text-blue-600">({skill.proficiency})</span>
                                <button
                                  onClick={async () => {
                                    if (confirm('Are you sure you want to delete this skill?')) {
                                      try {
                                        await axios.delete(`${API}/skills/${skill.id}`);
                                        fetchData();
                                      } catch (error) {
                                        console.error('Error deleting skill:', error);
                                      }
                                    }
                                  }}
                                  className="text-red-500 hover:text-red-700 text-xs"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Code Snippets Section */}
            {adminSection === 'code' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add Code Snippet</h3>
                <form onSubmit={handleCodeSnippetSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Snippet Title</label>
                      <input
                        type="text"
                        value={codeSnippetForm.title}
                        onChange={(e) => setCodeSnippetForm({...codeSnippetForm, title: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Parametric Bracket Design"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Programming Language</label>
                      <select
                        value={codeSnippetForm.language}
                        onChange={(e) => setCodeSnippetForm({...codeSnippetForm, language: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="python">Python</option>
                        <option value="javascript">JavaScript</option>
                        <option value="cpp">C++</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Description</label>
                    <textarea
                      value={codeSnippetForm.description}
                      onChange={(e) => setCodeSnippetForm({...codeSnippetForm, description: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Explain what this code does and how it's used..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Project Context (Optional)</label>
                    <input
                      type="text"
                      value={codeSnippetForm.project_context}
                      onChange={(e) => setCodeSnippetForm({...codeSnippetForm, project_context: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Used in Project XYZ for automated part generation"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Code</label>
                    <textarea
                      value={codeSnippetForm.code}
                      onChange={(e) => setCodeSnippetForm({...codeSnippetForm, code: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                      rows="15"
                      placeholder="Paste your code here..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colours"
                  >
                    Add Code Snippet
                  </button>
                </form>
              </div>
            )}
            </div>
          )}
        </div>
      </section>
    );
  };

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