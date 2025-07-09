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
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, projectsRes, skillsRes, codeSnippetsRes] = await Promise.all([
        axios.get(`${API}/profile`).catch(() => ({ data: null })),
        axios.get(`${API}/projects`).catch(() => ({ data: [] })),
        axios.get(`${API}/skills`).catch(() => ({ data: [] })),
        axios.get(`${API}/code-snippets`).catch(() => ({ data: [] }))
      ]);
      
      setProfile(profileRes.data);
      setProjects(projectsRes.data);
      setSkills(skillsRes.data);
      setCodeSnippets(codeSnippetsRes.data);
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
                      src={`${BACKEND_URL}${profile.photo}`} 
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
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl text-blue-400 mb-4">🛠️</div>
            <p className="text-xl text-slate-600 mb-4">No projects yet</p>
            <p className="text-slate-500">Use the admin panel to add your first project</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {project.images?.length > 0 && (
                  <img 
                    src={`${BACKEND_URL}${project.images[0]}`} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{project.role}</p>
                  <p className="text-slate-600 mb-4">{project.summary}</p>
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
                            href={`${BACKEND_URL}${file}`}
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
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 rounded-lg p-6 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-4">Parametric Bracket Design</h3>
              <div className="bg-slate-800 rounded p-4 overflow-x-auto">
                <pre className="text-sm text-green-400">
                  <code>{`import cadquery as cq

# Create parametric bracket
def create_bracket(width=50, height=30, thickness=5):
    bracket = (
        cq.Workplane("XY")
        .box(width, height, thickness)
        .faces(">Z")
        .workplane()
        .circle(8)
        .cutThruAll()
        .faces(">X")
        .workplane()
        .circle(5)
        .cutThruAll()
    )
    return bracket

# Generate bracket with custom dimensions
result = create_bracket(width=60, height=40, thickness=8)`}</code>
                </pre>
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-lg p-6 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-4">Threaded Rod Assembly</h3>
              <div className="bg-slate-800 rounded p-4 overflow-x-auto">
                <pre className="text-sm text-green-400">
                  <code>{`import cadquery as cq

# Create threaded rod with nuts
def threaded_assembly(length=100, diameter=8):
    # Main rod
    rod = (
        cq.Workplane("XY")
        .circle(diameter/2)
        .extrude(length)
    )
    
    # Hex nuts
    nut = (
        cq.Workplane("XY")
        .polygon(6, diameter*1.5)
        .extrude(diameter*0.8)
        .faces(">Z")
        .circle(diameter/2)
        .cutThruAll()
    )
    
    # Assembly
    assembly = rod.union(nut.translate((0,0,10)))
    return assembly`}</code>
                </pre>
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-lg p-6 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-4">Gear Generation</h3>
              <div className="bg-slate-800 rounded p-4 overflow-x-auto">
                <pre className="text-sm text-green-400">
                  <code>{`import cadquery as cq
import math

# Parametric gear generator
def create_gear(teeth=20, module=2, thickness=10):
    # Calculate gear dimensions
    pitch_diameter = teeth * module
    outer_diameter = pitch_diameter + 2 * module
    
    # Create gear profile
    gear = (
        cq.Workplane("XY")
        .circle(outer_diameter/2)
        .extrude(thickness)
        .faces(">Z")
        .circle(5)  # Center hole
        .cutThruAll()
    )
    
    # Add gear teeth (simplified)
    for i in range(teeth):
        angle = (360 / teeth) * i
        tooth = (
            cq.Workplane("XY")
            .transformed(rotate=(0,0,angle))
            .rect(2, module*1.5)
            .extrude(thickness)
        )
        gear = gear.cut(tooth)
    
    return gear`}</code>
                </pre>
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-lg p-6 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-4">Automated Part Array</h3>
              <div className="bg-slate-800 rounded p-4 overflow-x-auto">
                <pre className="text-sm text-green-400">
                  <code>{`import cadquery as cq

# Create array of parts with variations
def create_part_array(rows=3, cols=3, spacing=25):
    parts = []
    
    for i in range(rows):
        for j in range(cols):
            # Create base part
            part = (
                cq.Workplane("XY")
                .box(15, 15, 10)
                .faces(">Z")
                .circle(3)
                .cutThruAll()
            )
            
            # Position part in array
            x_pos = j * spacing
            y_pos = i * spacing
            positioned_part = part.translate((x_pos, y_pos, 0))
            parts.append(positioned_part)
    
    # Combine all parts
    result = parts[0]
    for part in parts[1:]:
        result = result.union(part)
    
    return result`}</code>
                </pre>
              </div>
            </div>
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
                  href={`${BACKEND_URL}${profile.resume}`} 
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