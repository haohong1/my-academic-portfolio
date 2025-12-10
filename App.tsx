import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Briefcase, 
  Award, 
  Code2, 
  Mail, 
  MapPin, 
  Globe,
  Menu,
  X,
  Edit3,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Check,
  Link as LinkIcon,
  ExternalLink,
  Image as ImageIcon
} from 'lucide-react';
import { DATA } from './constants';
import { Language, ProfileData } from './types';

// --- Helper Components for Inline Editing ---

interface EditableTextProps {
  value: string;
  isEditing: boolean;
  onChange: (val: string) => void;
  className?: string;
  multiline?: boolean;
  placeholder?: string;
}

const EditableText: React.FC<EditableTextProps> = ({ 
  value, 
  isEditing, 
  onChange, 
  className = "", 
  multiline = false,
  placeholder = "Empty..."
}) => {
  if (!isEditing) {
    return <span className={className}>{value || placeholder}</span>;
  }

  const baseInputStyles = `bg-yellow-50/80 border-b-2 border-academic-400 focus:border-academic-600 focus:bg-white text-slate-900 outline-none transition-all px-1 rounded-t w-full ${className}`;

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputStyles} min-h-[120px] resize-y shadow-sm p-2`}
        placeholder={placeholder}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={baseInputStyles}
      placeholder={placeholder}
    />
  );
};

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ href, children, onClick }) => (
  <a 
    href={href} 
    onClick={(e) => {
      // Smooth scroll handling
      if (href.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          if (onClick) onClick();
        }
      } else {
        if (onClick) onClick();
      }
    }}
    className="text-base font-medium text-slate-600 hover:text-academic-600 transition-colors relative group py-2 cursor-pointer"
  >
    {children}
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-academic-600 transition-all group-hover:w-full"></span>
  </a>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Data State
  const [fullData, setFullData] = useState(DATA);
  const [isEditing, setIsEditing] = useState(false);

  // Load saved data
  useEffect(() => {
    const savedData = localStorage.getItem('portfolio_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Ensure new fields exist if loading old data structure
        if (!parsed.en.hero.avatarUrl) parsed.en.hero.avatarUrl = DATA.en.hero.avatarUrl;
        if (!parsed.cn.hero.avatarUrl) parsed.cn.hero.avatarUrl = DATA.cn.hero.avatarUrl;
        
        setFullData(parsed);
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    }
  }, []);

  const data = fullData[lang];

  // --- Update Helpers ---

  const updateField = (path: string[], value: any) => {
    setFullData(prev => {
      const newData = { ...prev };
      let current: any = newData[lang];
      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]];
      }
      current[path[path.length - 1]] = value;
      return newData;
    });
  };

  const updateListItem = (section: keyof ProfileData, index: number, field: string, value: string) => {
    setFullData(prev => {
      const newData = { ...prev };
      // @ts-ignore
      newData[lang][section].items[index][field] = value;
      return newData;
    });
  };

  const addListItem = (section: keyof ProfileData, template: any) => {
    setFullData(prev => {
      const newData = { ...prev };
      // @ts-ignore
      newData[lang][section].items.unshift({ ...template, id: Date.now().toString() });
      return newData;
    });
  };

  const removeListItem = (section: keyof ProfileData, index: number) => {
    if (!window.confirm("Delete this item?")) return;
    setFullData(prev => {
      const newData = { ...prev };
      // @ts-ignore
      newData[lang][section].items.splice(index, 1);
      return newData;
    });
  };

  const updateSkill = (catIndex: number, skillIndex: number, value: string) => {
    setFullData(prev => {
      const newData = { ...prev };
      newData[lang].skills.categories[catIndex].items[skillIndex] = value;
      return newData;
    });
  };

  const saveChanges = () => {
    localStorage.setItem('portfolio_data', JSON.stringify(fullData));
    setIsEditing(false);
  };

  const resetData = () => {
    if (window.confirm('Reset all content to default?')) {
      setFullData(DATA);
      localStorage.removeItem('portfolio_data');
      setIsEditing(false);
    }
  };

  // Image Upload Helper
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFullData(prev => {
           const newData = { ...prev };
           newData.en.hero.avatarUrl = reader.result as string;
           newData.cn.hero.avatarUrl = reader.result as string;
           return newData;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleLang = () => setLang(prev => prev === 'en' ? 'cn' : 'en');

  return (
    <div className={`min-h-screen relative font-sans text-lg text-slate-800 ${isEditing ? 'cursor-cell' : ''}`}>
      
      {/* --- Edit Mode Bar (Visible when editing) --- */}
      {isEditing && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-6 animate-in slide-in-from-top-5 w-max max-w-[90vw]">
          <div className="flex items-center gap-2 text-yellow-400 font-bold text-base whitespace-nowrap">
            <Edit3 size={20} />
            <span className="hidden sm:inline">Editing Mode</span>
          </div>
          <div className="h-6 w-px bg-slate-700"></div>
          <button onClick={resetData} className="text-slate-400 hover:text-red-400 text-sm font-medium flex items-center gap-2 whitespace-nowrap">
            <RotateCcw size={16} /> Reset
          </button>
          <button onClick={saveChanges} className="bg-academic-600 hover:bg-academic-500 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap">
            <Save size={16} /> Save
          </button>
        </div>
      )}

      {/* --- Header / Navigation --- */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="font-serif font-bold text-2xl tracking-tight text-slate-900">
            {lang === 'en' ? 'Haohong Lai.' : '赖豪鸿.'}
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            <NavItem href="#about">{data.nav.about}</NavItem>
            <NavItem href="#education">{data.nav.education}</NavItem>
            <NavItem href="#publications">{data.nav.publications}</NavItem>
            <NavItem href="#experience">{data.nav.experience}</NavItem>
            <NavItem href="#awards">{data.nav.awards}</NavItem>
            <NavItem href="#skills">{data.nav.skills}</NavItem>
            
            <div className="h-8 w-px bg-slate-200 mx-2"></div>

            <button 
              onClick={toggleLang} 
              className="px-4 py-1.5 rounded-full border border-slate-300 text-sm font-bold hover:bg-slate-100 transition-all"
            >
              {lang === 'en' ? '中文' : 'EN'}
            </button>
            
            <button
              onClick={() => isEditing ? saveChanges() : setIsEditing(true)}
              className={`p-2.5 transition-colors rounded-full ${isEditing ? 'bg-academic-100 text-academic-700' : 'text-slate-500 hover:text-academic-600'}`}
              title={isEditing ? "Save Changes" : "Edit Page"}
            >
              {isEditing ? <Check size={22} /> : <Edit3 size={22} />}
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={toggleLang} className="px-3 py-1.5 rounded border border-slate-300 text-xs font-bold">
              {lang === 'en' ? 'CN' : 'EN'}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 shadow-lg">
             <NavItem href="#about" onClick={() => setMobileMenuOpen(false)}>{data.nav.about}</NavItem>
             <NavItem href="#education" onClick={() => setMobileMenuOpen(false)}>{data.nav.education}</NavItem>
             <NavItem href="#publications" onClick={() => setMobileMenuOpen(false)}>{data.nav.publications}</NavItem>
             <NavItem href="#experience" onClick={() => setMobileMenuOpen(false)}>{data.nav.experience}</NavItem>
             <NavItem href="#awards" onClick={() => setMobileMenuOpen(false)}>{data.nav.awards}</NavItem>
             <NavItem href="#skills" onClick={() => setMobileMenuOpen(false)}>{data.nav.skills}</NavItem>
             <button 
                onClick={() => { setIsEditing(!isEditing); setMobileMenuOpen(false); }}
                className="flex items-center gap-3 text-academic-600 font-bold w-full pt-6 border-t border-slate-100 mt-2 text-lg"
             >
               <Edit3 size={20} /> {isEditing ? 'Exit Edit' : 'Edit Content'}
             </button>
          </div>
        )}
      </header>

      <main className="pt-20">
        {/* --- Hero Section --- */}
        <section id="about" className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-academic-50/50 to-white overflow-hidden py-20">
            <div className="absolute top-20 right-0 -mr-20 w-[30rem] h-[30rem] bg-academic-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
            <div className="absolute top-40 left-0 -ml-20 w-[25rem] h-[25rem] bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

            <div className="max-w-5xl mx-auto px-6 text-center z-10 w-full">
              <div className="mb-10 relative inline-block group">
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full p-1.5 bg-gradient-to-tr from-academic-500 to-purple-500 mx-auto relative">
                    <img 
                      src={data.hero.avatarUrl} 
                      alt="Profile" 
                      className="w-full h-full rounded-full object-cover border-4 border-white shadow-xl"
                      onError={(e) => {
                          e.currentTarget.src = "https://ui-avatars.com/api/?name=HL&background=0284c7&color=fff&size=200";
                      }}
                    />
                    {isEditing && (
                        <label className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 bg-white p-2 rounded-lg shadow-xl border border-slate-200 z-20 cursor-pointer hover:bg-slate-50 flex flex-col items-center group/btn transition-all hover:scale-105">
                            <div className="flex items-center gap-2 text-xs font-bold text-academic-600 mb-1">
                                <ImageIcon size={14} /> <span>Upload Photo</span>
                            </div>
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                            <span className="text-[10px] text-slate-400">Click to choose file</span>
                        </label>
                    )}
                </div>
              </div>
              
              <div className="mb-6">
                <EditableText 
                    value={data.hero.name} 
                    isEditing={isEditing} 
                    onChange={(v) => updateField(['hero', 'name'], v)}
                    className="text-5xl md:text-7xl font-serif font-bold text-slate-900 tracking-tight block w-full text-center bg-transparent"
                />
              </div>
              <div className="mb-8">
                <EditableText 
                    value={data.hero.title} 
                    isEditing={isEditing} 
                    onChange={(v) => updateField(['hero', 'title'], v)}
                    className="text-2xl md:text-3xl text-slate-600 font-serif font-light block w-full text-center bg-transparent"
                />
              </div>
              <div className="mb-12 max-w-3xl mx-auto">
                 <EditableText 
                    value={data.hero.tagline} 
                    isEditing={isEditing} 
                    onChange={(v) => updateField(['hero', 'tagline'], v)}
                    multiline
                    className="text-xl md:text-2xl text-slate-500 leading-relaxed font-serif block w-full text-center bg-transparent"
                />
              </div>

              <div className="flex flex-wrap justify-center gap-6 text-base text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                    <MapPin size={20} /> 
                    <EditableText value={data.hero.location} isEditing={isEditing} onChange={(v) => updateField(['hero', 'location'], v)} />
                </div>
                <div className="flex items-center gap-2">
                    <Mail size={20} />
                    <a href={`mailto:${data.hero.email}`} className="hover:text-academic-600 transition-colors">
                      <EditableText value={data.hero.email} isEditing={isEditing} onChange={(v) => updateField(['hero', 'email'], v)} />
                    </a>
                </div>
                 <div className="flex items-center gap-2">
                    <Globe size={20} />
                    <EditableText value={data.hero.scholar} isEditing={isEditing} onChange={(v) => updateField(['hero', 'scholar'], v)} />
                </div>
              </div>
            </div>
        </section>

        {/* --- About Section --- */}
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mx-auto text-center md:text-left">
              <h3 className="text-base font-bold text-academic-600 uppercase tracking-widest mb-6 font-sans">{data.about.title}</h3>
              <div className="text-xl md:text-2xl font-serif leading-loose text-slate-800">
                <EditableText 
                    value={data.about.content} 
                    isEditing={isEditing} 
                    onChange={(v) => updateField(['about', 'content'], v)}
                    multiline
                    className="w-full text-center md:text-left bg-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- Education Section --- */}
        <section id="education" className="py-24 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
               <div className="flex items-center gap-4">
                <GraduationCap className="text-academic-600" size={40} />
                <h2 className="text-4xl font-serif font-bold text-slate-900">{data.education.title}</h2>
               </div>
               {isEditing && (
                   <button 
                    onClick={() => addListItem('education', { degree: "New Degree", institution: "University Name", period: "Year - Year", details: "Details here" })}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-green-700 shadow-md"
                   >
                       <Plus size={18} /> Add
                   </button>
               )}
            </div>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {data.education.items.map((item, idx) => (
                <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  
                  {/* Timeline Dot */}
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-slate-50 bg-slate-200 group-hover:bg-academic-500 group-hover:text-white transition-colors shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-xs font-bold">
                  </div>
                  
                  {/* Card */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative group/card hover:shadow-md transition-all">
                    {isEditing && (
                        <button 
                            onClick={() => removeListItem('education', idx)}
                            className="absolute -top-3 -right-3 bg-red-100 text-red-600 p-2 rounded-full hover:bg-red-600 hover:text-white transition-colors z-20 shadow-sm"
                            title="Remove Item"
                        >
                            <Trash2 size={16} />
                        </button>
                    )}
                    <div className="flex flex-col mb-2 gap-1">
                       <h3 className="text-2xl font-bold font-serif text-slate-900 w-full">
                           <EditableText value={item.institution} isEditing={isEditing} onChange={(v) => updateListItem('education', idx, 'institution', v)} />
                       </h3>
                       <span className="text-base font-semibold text-academic-600">
                           <EditableText value={item.period} isEditing={isEditing} onChange={(v) => updateListItem('education', idx, 'period', v)} />
                       </span>
                    </div>
                    <div className="text-xl font-medium text-slate-700 mb-4 font-serif">
                        <EditableText value={item.degree} isEditing={isEditing} onChange={(v) => updateListItem('education', idx, 'degree', v)} />
                    </div>
                    <div className="text-lg text-slate-600 leading-relaxed font-serif">
                        <EditableText value={item.details} isEditing={isEditing} onChange={(v) => updateListItem('education', idx, 'details', v)} multiline />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Experience Section --- */}
        <section id="experience" className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
               <div className="flex items-center gap-4">
                <Briefcase className="text-academic-600" size={40} />
                <h2 className="text-4xl font-serif font-bold text-slate-900">{data.experience.title}</h2>
               </div>
               {isEditing && (
                   <button 
                    onClick={() => addListItem('experience', { role: "New Role", company: "Company", period: "Period", description: "Description" })}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-green-700 shadow-md"
                   >
                       <Plus size={18} /> Add
                   </button>
               )}
            </div>

            <div className="grid gap-12">
              {data.experience.items.map((item, idx) => (
                <div key={item.id} className="flex flex-col md:flex-row gap-6 md:gap-12 group relative">
                   {isEditing && (
                        <button 
                            onClick={() => removeListItem('experience', idx)}
                            className="absolute top-0 right-0 md:-left-12 md:top-2 bg-red-50 text-red-500 p-2 rounded-full hover:bg-red-600 hover:text-white transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    )}
                  <div className="md:w-1/4 pt-1">
                    <span className="inline-block px-4 py-1.5 bg-slate-100 rounded-lg text-sm font-bold text-slate-600 border border-slate-200">
                      <EditableText value={item.period} isEditing={isEditing} onChange={(v) => updateListItem('experience', idx, 'period', v)} />
                    </span>
                  </div>
                  <div className="md:w-3/4 pb-10 border-b border-slate-100 last:border-0">
                    <h3 className="text-2xl font-bold font-serif text-slate-900 mb-2">
                        <EditableText value={item.role} isEditing={isEditing} onChange={(v) => updateListItem('experience', idx, 'role', v)} />
                    </h3>
                    <h4 className="text-xl text-slate-600 mb-4 font-serif italic">
                        <EditableText value={item.company} isEditing={isEditing} onChange={(v) => updateListItem('experience', idx, 'company', v)} />
                    </h4>
                    <div className="text-lg text-slate-600 leading-relaxed font-serif">
                        <EditableText value={item.description} isEditing={isEditing} onChange={(v) => updateListItem('experience', idx, 'description', v)} multiline />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Publications Section --- */}
        <section id="publications" className="py-24 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
               <div className="flex items-center gap-4">
                <BookOpen className="text-academic-600" size={40} />
                <h2 className="text-4xl font-serif font-bold text-slate-900">{data.publications.title}</h2>
               </div>
               {isEditing && (
                   <button 
                    onClick={() => addListItem('publications', { title: "New Paper", authors: "Authors", journal: "Conference/Journal", year: "Year", tags: ["Tag"], link: "" })}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-green-700 shadow-md"
                   >
                       <Plus size={18} /> Add
                   </button>
               )}
            </div>

            <div className="grid gap-8">
              {data.publications.items.map((pub, idx) => (
                <div key={pub.id} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm relative group hover:shadow-md transition-all">
                  {isEditing && (
                    <button 
                        onClick={() => removeListItem('publications', idx)}
                        className="absolute -top-3 -right-3 bg-red-100 text-red-600 p-2 rounded-full hover:bg-red-600 hover:text-white transition-colors z-20 shadow-sm"
                    >
                        <Trash2 size={16} />
                    </button>
                  )}
                  <div className="flex flex-col gap-4">
                    <h3 className="text-2xl font-bold font-serif text-slate-900 leading-tight">
                      <EditableText value={pub.title} isEditing={isEditing} onChange={(v) => updateListItem('publications', idx, 'title', v)} multiline />
                    </h3>
                    <p className="text-lg text-slate-600 font-serif">
                      <EditableText value={pub.authors} isEditing={isEditing} onChange={(v) => updateListItem('publications', idx, 'authors', v)} />
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-base mt-2">
                        <span className="font-serif italic text-slate-800 bg-yellow-50 px-3 py-1 rounded border border-yellow-100">
                            <EditableText value={pub.journal} isEditing={isEditing} onChange={(v) => updateListItem('publications', idx, 'journal', v)} />
                        </span>
                        <span className="text-slate-500 font-semibold">
                             <EditableText value={pub.year} isEditing={isEditing} onChange={(v) => updateListItem('publications', idx, 'year', v)} />
                        </span>
                        
                        {/* URL Editor */}
                        <div className="flex items-center gap-2">
                            {isEditing ? (
                                <div className="flex items-center gap-2 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                                    <LinkIcon size={14} className="text-slate-400" />
                                    <input 
                                        type="text"
                                        value={pub.link || ""}
                                        onChange={(e) => updateListItem('publications', idx, 'link', e.target.value)}
                                        placeholder="https://..."
                                        className="bg-transparent text-sm outline-none text-slate-600 w-40"
                                    />
                                </div>
                            ) : (
                                pub.link && (
                                    <a 
                                        href={pub.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-academic-600 hover:underline font-medium flex items-center gap-1"
                                    >
                                        View Paper <ExternalLink size={16} />
                                    </a>
                                )
                            )}
                        </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* --- Awards Section --- */}
        <section id="awards" className="py-24 bg-white">
             <div className="max-w-5xl mx-auto px-6">
                <div className="flex items-center gap-4 mb-10">
                    <Award className="text-academic-600" size={40} />
                    <h2 className="text-4xl font-serif font-bold text-slate-900">{data.awards.title}</h2>
                </div>
                <div className="bg-slate-50 rounded-2xl p-10 border border-slate-100">
                    <ul className="space-y-6">
                        {data.awards.items.map((award, idx) => (
                            <li key={idx} className="flex items-start gap-4">
                                <span className="mt-2.5 w-2 h-2 bg-academic-500 rounded-full shrink-0"></span>
                                <span className="text-xl text-slate-700 leading-relaxed font-serif">
                                     <EditableText value={award} isEditing={isEditing} onChange={(v) => {
                                         // manual list update for simple string array
                                         setFullData(prev => {
                                             const newData = { ...prev };
                                             // @ts-ignore
                                             newData[lang].awards.items[idx] = v;
                                             return newData;
                                         })
                                     }} />
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
             </div>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="py-24 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
             <div className="flex items-center gap-4 mb-10">
                <Code2 className="text-academic-600" size={36} />
                <h2 className="text-3xl font-serif font-bold text-slate-900">{data.skills.title}</h2>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {data.skills.categories.map((cat, catIdx) => (
                 <div key={catIdx} className="border border-slate-200 p-8 rounded-2xl bg-white shadow-sm">
                   <h4 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-6 border-b border-slate-100 pb-3">
                       {cat.name}
                   </h4>
                   <div className="flex flex-wrap gap-3">
                     {cat.items.map((skill, sIdx) => (
                        <div key={sIdx} className="relative group">
                            <span className="inline-block">
                                <span className={`px-4 py-2 bg-slate-50 text-slate-700 rounded-lg text-lg font-medium font-serif border border-slate-200 ${isEditing ? 'pr-8' : ''}`}>
                                    {isEditing ? (
                                        <input 
                                            value={skill} 
                                            onChange={(e) => updateSkill(catIdx, sIdx, e.target.value)}
                                            className="bg-transparent w-full outline-none" 
                                        />
                                    ) : skill}
                                </span>
                            </span>
                        </div>
                     ))}
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="bg-slate-900 text-slate-300 py-16">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
             <div className="text-center md:text-left">
               <h4 className="text-white font-serif text-2xl font-bold mb-2">{data.hero.name}</h4>
               <p className="text-base text-slate-500">© {new Date().getFullYear()} Academic Portfolio.</p>
             </div>
             
             <div className="flex gap-8">
               <a href={`mailto:${data.hero.email}`} className="hover:text-white transition-colors p-2"><Mail size={24} /></a>
             </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;