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
                <div className="mb-6">
                  {profile?.photo ? (
                    <img 
                      src={`${BACKEND_URL}/api${profile.photo}`} 
                      alt="Profile" 
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    />
                  ) : (
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <div className="text-white text-4xl font-bold">
                        {profile?.name?.split(' ').map(n => n[0]).join('') || 'DE'}
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-slate-600 mb-6">
                  {profile?.bio || 'Passionate design engineer with expertise in CAD/CAM systems, parametric modeling, and standards-compliant design. Experienced in creating precise mechanical systems that meet industry standards.'}
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Education</h3>
                    <p className="text-slate-600">
                      {profile?.education || 'Bachelor of Engineering in Mechanical Engineering'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Specializations</h3>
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
            <div className="workspace-image">
              <img 
                src="https://images.unsplash.com/photo-1657972170499-3376d9eb8f65" 
                alt="Programming Workspace" 
                className="rounded-lg shadow-lg"
              />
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
      'Programming': ['Python', 'Parametric Modeling'],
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
                    optimization. Every dimension, every feature, and every relationship can be mathematically defined 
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
        <h2 className="text-4xl font-bold mb-12 text-center">Contact & Resume</h2>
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
              <h3 className="text-2xl font-bold mb-4">Download Resume</h3>
              {profile?.resume ? (
                <a 
                  href={`${BACKEND_URL}/api${profile.resume}`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  📄 Download PDF Resume
                </a>
              ) : (
                <p className="text-gray-400">Resume will be available soon</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );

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
    const [codeSnippetForm, setCodeSnippetForm] = useState({
      title: '',
      description: '',
      code: '',
      language: 'python',
      project_context: ''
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

    const handleFileUpload = async (file, type, projectId = null) => {
      const formData = new FormData();
      formData.append('file', file);
      
      try {
        let url;
        if (type === 'photo') {
          url = `${API}/profile/photo`;
        } else if (type === 'resume') {
          url = `${API}/profile/resume`;
        } else if (type === 'project-image') {
          url = `${API}/projects/${projectId}/images`;
        } else if (type === 'project-file') {
          url = `${API}/projects/${projectId}/files`;
        }
        
        await axios.post(url, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        alert('File uploaded successfully!');
        fetchData();
      } catch (error) {
        console.error('Error uploading file:', error);
        alert('Error uploading file');
      }
    };

    return (
      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Admin Panel</h2>
          
          <div className="max-w-6xl mx-auto">
            <div className="flex mb-8 space-x-4">
              {[
                { id: 'profile', label: 'Profile Management' },
                { id: 'projects', label: 'Project Management' },
                { id: 'future-projects', label: 'Future Projects' },
                { id: 'code', label: 'Code Snippets' },
                { id: 'files', label: 'File Management' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setAdminSection(item.id)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    adminSection === item.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {adminSection === 'profile' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Profile Information</h3>
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Name</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Tagline</label>
                    <input
                      type="text"
                      value={profileForm.tagline}
                      onChange={(e) => setProfileForm({...profileForm, tagline: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="I design precise, standards-compliant mechanical systems..."
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Bio</label>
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
                    <label className="block text-slate-700 font-semibold mb-2">LinkedIn</label>
                    <input
                      type="url"
                      value={profileForm.linkedin}
                      onChange={(e) => setProfileForm({...profileForm, linkedin: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://linkedin.com/in/your-profile"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Specializations (comma-separated)</label>
                    <input
                      type="text"
                      value={profileForm.specializations.join(', ')}
                      onChange={(e) => setProfileForm({...profileForm, specializations: e.target.value.split(', ').filter(s => s.trim())})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CAD Design, GD&T, DFM, ISO Standards"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Update Profile
                  </button>
                </form>
              </div>
            )}

            {adminSection === 'projects' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add New Project</h3>
                <form onSubmit={handleProjectSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Project Title</label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                      placeholder="SolidWorks, CadQuery, Python"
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
                    <label className="block text-slate-700 font-semibold mb-2">Process</label>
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
                    <label className="block text-slate-700 font-semibold mb-2">Result</label>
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
                    <label className="block text-slate-700 font-semibold mb-2">Standards Followed</label>
                    <input
                      type="text"
                      value={projectForm.standards}
                      onChange={(e) => setProjectForm({...projectForm, standards: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="ISO 2768, DIN EN, ASME Y14.5"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Create Project
                  </button>
                </form>
              </div>
            )}

            {adminSection === 'future-projects' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add Future Project</h3>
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
                      <label className="block text-slate-700 font-semibold mb-2">Status</label>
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
                    <label className="block text-slate-700 font-semibold mb-2">Description</label>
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
                    <label className="block text-slate-700 font-semibold mb-2">Technologies (comma-separated)</label>
                    <input
                      type="text"
                      value={futureProjectForm.technologies.join(', ')}
                      onChange={(e) => setFutureProjectForm({...futureProjectForm, technologies: e.target.value.split(', ').filter(s => s.trim())})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CadQuery, Python, Arduino, Raspberry Pi"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">Goals</label>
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
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Add Future Project
                  </button>
                </form>
                
                <div className="mt-12">
                  <h4 className="text-xl font-bold text-slate-800 mb-4">Existing Future Projects</h4>
                  {futureProjects.length === 0 ? (
                    <p className="text-slate-500">No future projects yet. Add your first future project above!</p>
                  ) : (
                    <div className="space-y-4">
                      {futureProjects.map(project => (
                        <div key={project.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-semibold text-slate-800">{project.title}</h5>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                project.status === 'Planning' ? 'bg-yellow-100 text-yellow-800' :
                                project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                project.status === 'Testing' ? 'bg-purple-100 text-purple-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {project.status}
                              </span>
                              <button
                                onClick={async () => {
                                  if (confirm('Are you sure you want to delete this future project?')) {
                                    try {
                                      await axios.delete(`${API}/future-projects/${project.id}`);
                                      fetchData();
                                    } catch (error) {
                                      console.error('Error deleting project:', error);
                                    }
                                  }
                                }}
                                className="text-red-500 hover:text-red-700 text-sm"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="text-slate-600 text-sm mb-2">{project.description}</p>
                          <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span>{project.progress_percentage}% Complete</span>
                            {project.expected_completion && <span>Due: {project.expected_completion}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {adminSection === 'code' && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Add Code Snippet</h3>
                <form onSubmit={handleCodeSnippetSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Title</label>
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
                      <label className="block text-slate-700 font-semibold mb-2">Language</label>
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
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Add Code Snippet
                  </button>
                </form>
                
                <div className="mt-12">
                  <h4 className="text-xl font-bold text-slate-800 mb-4">Existing Code Snippets</h4>
                  {codeSnippets.length === 0 ? (
                    <p className="text-slate-500">No code snippets yet. Add your first snippet above!</p>
                  ) : (
                    <div className="space-y-4">
                      {codeSnippets.map(snippet => (
                        <div key={snippet.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-semibold text-slate-800">{snippet.title}</h5>
                            <button
                              onClick={async () => {
                                if (confirm('Are you sure you want to delete this code snippet?')) {
                                  try {
                                    await axios.delete(`${API}/code-snippets/${snippet.id}`);
                                    fetchData();
                                  } catch (error) {
                                    console.error('Error deleting snippet:', error);
                                  }
                                }
                              }}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                          <p className="text-slate-600 text-sm mb-2">{snippet.description}</p>
                          {snippet.project_context && (
                            <p className="text-blue-600 text-sm mb-2">🔗 {snippet.project_context}</p>
                          )}
                          <div className="bg-slate-800 rounded p-3 overflow-x-auto">
                            <pre className="text-green-400 text-xs">
                              <code>{snippet.code.length > 200 ? snippet.code.substring(0, 200) + '...' : snippet.code}</code>
                            </pre>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {adminSection === 'files' && (
              <div className="space-y-8">
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">Upload Profile Files</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Profile Photo</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0], 'photo')}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Resume (PDF)</label>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0], 'resume')}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">Upload Project Files</h3>
                  <div className="space-y-4">
                    {projects.map(project => (
                      <div key={project.id} className="border rounded-lg p-4">
                        <h4 className="font-semibold text-slate-800 mb-4">{project.title}</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-slate-700 font-semibold mb-2">Upload Images</label>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={(e) => {
                                Array.from(e.target.files).forEach(file => {
                                  handleFileUpload(file, 'project-image', project.id);
                                });
                              }}
                              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-slate-700 font-semibold mb-2">Upload Files (STEP, PDF, etc.)</label>
                            <input
                              type="file"
                              multiple
                              onChange={(e) => {
                                Array.from(e.target.files).forEach(file => {
                                  handleFileUpload(file, 'project-file', project.id);
                                });
                              }}
                              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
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