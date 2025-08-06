'use client'

import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Code, Database, Smartphone, Server, Award, Calendar, ExternalLink, Globe, Star, Sparkles } from 'lucide-react'

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'education', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const languages = [
    { name: 'Arabe', level: 'Maternelle', percentage: 100, color: 'from-emerald-400 to-emerald-600', flag: '🇲🇦' },
    { name: 'Français', level: 'Courant', percentage: 90, color: 'from-blue-400 to-blue-600', flag: '🇫🇷' },
    { name: 'Anglais', level: 'Technique', percentage: 75, color: 'from-purple-400 to-purple-600', flag: '🇺🇸' }
  ]

  const skills = [
    {
      category: 'Frontend',
      icon: <Code className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      items: ['HTML5 & CSS3', 'Tailwind CSS', 'ReactJS', 'JavaScript ES6+'],
      delay: 'delay-100'
    },
    {
      category: 'Backend',
      icon: <Server className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
      items: ['Node.js', 'PHP', 'Laravel', 'Express.js'],
      delay: 'delay-200'
    },
    {
      category: 'Mobile',
      icon: <Smartphone className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      items: ['React Native', 'Cross-platform', 'Mobile UI/UX', 'App Store Deploy'],
      delay: 'delay-300'
    },
    {
      category: 'Base de Données',
      icon: <Database className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
      items: ['MongoDB', 'MySQL', 'SQL Relations', 'NoSQL'],
      delay: 'delay-400'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-lg z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Yassine
            </div>
            
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Accueil' },
                { id: 'about', label: 'À Propos' },
                { id: 'skills', label: 'Compétences' },
                { id: 'experience', label: 'Expérience' },
                { id: 'education', label: 'Formation' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-blue-600 ${
                    activeSection === item.id ? 'text-blue-600' : 'text-gray-700'
                  }`}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-2xl animate-bounce"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/10 rounded-full blur-xl animate-ping"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`text-white transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                Bonjour, je suis{' '}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent animate-pulse">
                  Yassine
                </span>
              </h1>
              <h2 className="text-2xl lg:text-3xl mb-6 text-gray-200">
                Développeur Full-Stack
              </h2>
              <p className="text-lg lg:text-xl mb-8 text-gray-300 leading-relaxed">
                Passionné par le développement web et mobile, je crée des solutions innovantes 
                avec les technologies modernes comme React, Node.js et React Native.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold rounded-full hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => scrollToSection('contact')}
                >
                  Me Contacter
                </button>
                <button 
                  className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transform transition-all duration-300"
                  onClick={() => scrollToSection('about')}
                >
                  En Savoir Plus
                </button>
              </div>
            </div>
            
            <div className={`text-center transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="relative">
                <div className="w-80 h-80 mx-auto relative">
                  <img 
                    src="/placeholder.svg?height=320&width=320&text=Professional+Developer"
                    alt="Yassine El-Khadraoui"
                    className="w-full h-full object-cover rounded-full shadow-2xl"
                  />
                  <div className="absolute inset-0 rounded-full border-4 border-yellow-400 animate-spin-slow"></div>
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-orange-500 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              À Propos de Moi
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Calendar className="w-6 h-6 text-blue-600 mr-3" />
                  Informations Personnelles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span><strong>Âge:</strong> 24 ans</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span><strong>Ville:</strong> Fès, Maroc</span>
                  </div>
                </div>
              </div>

              {/* Languages Party Section */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Globe className="w-6 h-6 text-purple-600 mr-3" />
                  Langues
                  <Sparkles className="w-5 h-5 text-yellow-500 ml-2 animate-pulse" />
                </h3>
                <div className="space-y-6">
                  {languages.map((lang, index) => (
                    <div key={lang.name} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                            {lang.flag}
                          </span>
                          <span className="font-semibold text-gray-800">{lang.name}</span>
                          <span className="text-sm text-gray-600">({lang.level})</span>
                        </div>
                        <div className="flex space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 transition-all duration-300 delay-${i * 100} ${
                                i < Math.floor(lang.percentage / 20) 
                                  ? 'text-yellow-400 fill-current animate-pulse' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${lang.color} rounded-full transition-all duration-1000 ease-out transform origin-left animate-pulse`}
                          style={{ width: `${lang.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Qualités Professionnelles</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Développeur full-stack passionné avec une solide expérience dans la création 
                  d'applications web et mobiles. Je me spécialise dans les technologies modernes 
                  et j'aime relever de nouveaux défis techniques.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { title: "L'Esprit d'équipe", color: "from-blue-500 to-cyan-500", delay: "delay-100" },
                    { title: "L'Adaptation", color: "from-green-500 to-emerald-500", delay: "delay-200" },
                    { title: "Créativité", color: "from-purple-500 to-pink-500", delay: "delay-300" }
                  ].map((quality, index) => (
                    <div key={quality.title} className={`text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${quality.delay}`}>
                      <div className={`w-16 h-16 bg-gradient-to-r ${quality.color} rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse`}>
                        <span className="text-white font-bold text-xl">{index + 1}</span>
                      </div>
                      <h5 className="font-semibold text-gray-800">{quality.title}</h5>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Compétences Techniques
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.category} className={`group transform transition-all duration-500 hover:-translate-y-4 ${skill.delay}`}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full">
                  <div className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {skill.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{skill.category}</h3>
                  <ul className="space-y-2">
                    {skill.items.map((item, itemIndex) => (
                      <li key={item} className={`text-gray-600 flex items-center transition-all duration-300 delay-${itemIndex * 100}`}>
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 animate-pulse"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Technologies & Outils</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {['MERN Stack', 'Git & GitHub', 'Architecture MVC', 'UML & MERISE'].map((tech, index) => (
                  <span 
                    key={tech} 
                    className={`px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-bounce`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Expérience Professionnelle
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-12">
            <div className="group">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-600 mb-2">Développeur Full-Stack</h3>
                    <h4 className="text-xl text-gray-700 mb-2">Twins Groupe</h4>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold animate-pulse">
                    Sept 2023 - Présent
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    "Création d'APIs avec Node.js: Développement d'APIs RESTful robustes et scalables",
                    "Intégration d'APIs: Intégration de diverses APIs externes, incluant des services bancaires",
                    "Développement mobile: Conception et développement d'applications mobiles avec React Native"
                  ].map((task, index) => (
                    <div key={index} className="flex items-start space-x-3 group-hover:translate-x-2 transition-transform duration-300" style={{ transitionDelay: `${index * 100}ms` }}>
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-700">{task}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-green-600 mb-2">Stagiaire Développeur</h3>
                    <h4 className="text-xl text-gray-700 mb-2">Maktoub Tech</h4>
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold animate-pulse">
                    Fév - Mai 2023
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    "Site de recrutement: Création d'un site web de recrutement complet avec Laravel",
                    "Application React: Développement d'un site web avec ReactJS et Firebase",
                    "E-commerce: Création d'un site e-commerce de liquidation avec la stack MERN"
                  ].map((task, index) => (
                    <div key={index} className="flex items-start space-x-3 group-hover:translate-x-2 transition-transform duration-300" style={{ transitionDelay: `${index * 100}ms` }}>
                      <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-700">{task}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Formation & Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4 animate-pulse">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Formation Académique</h3>
              </div>
              
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-6 hover:border-purple-500 transition-colors duration-300">
                  <h4 className="text-xl font-bold text-blue-600 mb-2">Diplôme Technicien Spécialisé</h4>
                  <p className="text-gray-700 mb-1">Développement Digital - Web Full Stack</p>
                  <p className="text-gray-600 mb-1">ISTA ROUTE IMOUZZAR FES</p>
                  <span className="text-sm text-gray-500 bg-blue-100 px-3 py-1 rounded-full">2021 - 2023</span>
                </div>
                
                <div className="border-l-4 border-green-500 pl-6 hover:border-emerald-500 transition-colors duration-300">
                  <h4 className="text-xl font-bold text-green-600 mb-2">Baccalauréat</h4>
                  <p className="text-gray-700 mb-1">Sciences de la Vie et de la Terre</p>
                  <p className="text-gray-600 mb-1">LYCEE COLLEGIAL NASSIM</p>
                  <span className="text-sm text-gray-500 bg-green-100 px-3 py-1 rounded-full">2020 - 2021</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mr-4 animate-pulse">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Certifications</h3>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-bold text-yellow-600">PCAP: Programming Essentials in Python</h4>
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-bounce">Nov 2022</span>
                  </div>
                  <p className="text-gray-600">Certification Python avancée</p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-bold text-blue-600">Microsoft Excel Office 2016</h4>
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-bounce">Juin 2022</span>
                  </div>
                  <p className="text-gray-600">Certification bureautique</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/5 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-2xl animate-bounce"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Contactez-Moi
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
            <p className="text-xl text-gray-300 mt-6">N'hésitez pas à me contacter pour discuter de vos projets</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: <Mail className="w-8 h-8" />, title: 'Email', info: 'elkhadraouiyassine@gmail.com', color: 'from-blue-500 to-cyan-500' },
              { icon: <Phone className="w-8 h-8" />, title: 'Téléphone', info: '+212 657057078', color: 'from-green-500 to-emerald-500' },
              { icon: <MapPin className="w-8 h-8" />, title: 'Localisation', info: 'Fès, Maroc', color: 'from-purple-500 to-pink-500' }
            ].map((contact, index) => (
              <div key={contact.title} className="text-center group">
                <div className={`w-20 h-20 bg-gradient-to-r ${contact.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 animate-pulse`}>
                  {contact.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{contact.title}</h3>
                <p className="text-gray-300">{contact.info}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-8">Suivez-moi</h3>
            <div className="flex justify-center space-x-6">
              <a 
                href="https://linkedin.com/in/yassine-el-khadraoui-157541257" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:scale-110 transform transition-all duration-300 shadow-lg hover:shadow-xl animate-bounce"
              >
                <Linkedin className="w-8 h-8" />
              </a>
              <a 
                href="https://github.com/khyassine2/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-16 h-16 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full flex items-center justify-center hover:scale-110 transform transition-all duration-300 shadow-lg hover:shadow-xl animate-bounce"
                style={{ animationDelay: '0.2s' }}
              >
                <Github className="w-8 h-8" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 Yassine El-Khadraoui. Tous droits réservés. 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Développé avec React & Tailwind CSS</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
