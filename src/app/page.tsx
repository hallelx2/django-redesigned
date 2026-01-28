import Image from "next/image";

export default function Home() {
  return (
    <>
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background-dark/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background-dark/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg group hover:bg-primary/20 transition-colors">
              <span className="text-primary font-bold text-xl tracking-tighter font-logo">dj</span>
            </div>
            <span className="hidden md:block font-logo font-bold text-2xl tracking-tight text-white lowercase">django</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-accent">
            <a className="text-sm font-semibold text-gray-300 hover:text-primary transition-colors tracking-wide" href="#">Overview</a>
            <a className="text-sm font-semibold text-gray-300 hover:text-primary transition-colors tracking-wide" href="#">Download</a>
            <a className="text-sm font-semibold text-gray-300 hover:text-primary transition-colors tracking-wide" href="#">Documentation</a>
            <a className="text-sm font-semibold text-gray-300 hover:text-primary transition-colors tracking-wide" href="#">Community</a>
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-gray-400 cursor-pointer hover:text-white transition-colors">search</span>
            <a className="hidden sm:flex items-center justify-center h-10 px-6 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-white hover:bg-white/10 transition-all font-accent" href="#">
              Github
            </a>
            <button className="flex items-center justify-center h-10 px-6 rounded-full bg-primary text-background-dark text-sm font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(23,207,84,0.3)] font-accent">
              Donate
            </button>
          </div>
        </div>
      </nav>

      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-mesh">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-30 mix-blend-screen animate-pulse-glow"></div>
          <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[100px] opacity-20 mix-blend-screen"></div>
          <div className="absolute top-20 right-20 w-2 h-2 bg-primary rounded-full blur-[1px] opacity-60 animate-float-slow"></div>
          <div className="absolute bottom-40 left-10 w-3 h-3 bg-teal-400 rounded-full blur-[2px] opacity-40 animate-float-medium"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-primary mb-8 tracking-wide uppercase font-accent">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Django 5.0 is now available
          </div>
          <h1 className="max-w-5xl text-5xl md:text-7xl lg:text-8xl font-heading font-semibold leading-[1.1] tracking-tight text-white mb-8 drop-shadow-2xl">
            The web framework for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">perfectionists with deadlines.</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-gray-400 font-normal leading-relaxed mb-12 font-sans">
            Ridiculously fast. Reassuringly secure. Exceedingly scalable.
            Build better web apps more quickly and with less code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center font-accent">
            <button className="h-14 px-8 rounded-lg bg-primary text-background-dark text-lg font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(23,207,84,0.4)]">
              Start Your Project
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            <button className="h-14 px-8 rounded-lg bg-surface-dark border border-white/10 text-white text-lg font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-2 group">
              <span className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors">terminal</span>
              Read the Docs
            </button>
          </div>
          <div className="mt-20 w-full max-w-3xl glass-panel rounded-xl border-t border-white/10 overflow-hidden shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-black/40 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="ml-4 text-xs text-gray-500 font-mono">views.py</div>
            </div>
            <div className="p-6 text-left font-mono text-sm md:text-base overflow-x-auto bg-[#0a0f0c]/80">
              <div className="text-gray-400"><span className="text-purple-400">from</span> django.http <span className="text-purple-400">import</span> HttpResponse</div>
              <div className="text-gray-400 mt-2"><span className="text-purple-400">def</span> <span className="text-blue-400">index</span>(request):</div>
              <div className="text-gray-300 ml-4">return <span className="text-green-400">HttpResponse</span>(<span className="text-yellow-300">"Hello, world. You&apos;re at the polls index."</span>)</div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-24 relative overflow-hidden bg-background-dark border-t border-white/5">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="text-center text-sm font-bold text-gray-500 uppercase tracking-widest mb-16 font-accent">Trusted by the giants</p>
          <div className="h-[400px] w-full relative flex items-center justify-center perspective-[1000px]">
            <div className="absolute z-30 transform scale-110 p-6 glass-panel rounded-full bg-background-dark/50 animate-float-slow">
              <img alt="Instagram Logo" className="w-16 h-16 opacity-90 grayscale hover:grayscale-0 transition-all duration-500 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIUEUmiXLtpMv6CbLtgsezKyAyG9n1_OkOvGT_0qwNbZgthF2oueW2HYsIFlRu0-zLbS4uXDHauO3389569sQUIt16GD29_xfX2tzDTIgzxzCB6gFq3yJtSWdc-F_D5ZfEg6VmYbP3kfNt7JpL0wMcqvqmFQnRymc58B3mi8_fJaejtx3G0IS2zCYddJIu-8XTNWhhsZYAgY5nG9e1Muwuwr_INMVi_FdIrOe0RRUnHszbSIVjgWza-mfMWvm_74oVFd4Fq7tDhA" />
            </div>
            <div className="absolute top-[10%] left-[20%] z-20 transform scale-90 blur-[1px] animate-float-medium">
              <div className="flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-gray-500">campaign</span>
                <span className="text-xs text-gray-500 font-bold uppercase font-heading">Disqus</span>
              </div>
            </div>
            <div className="absolute bottom-[20%] right-[25%] z-20 transform scale-95 animate-float-fast">
              <div className="flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-white">music_note</span>
                <span className="text-xs text-gray-300 font-bold uppercase font-heading">Spotify</span>
              </div>
            </div>
            <div className="absolute top-[15%] right-[15%] z-20 transform scale-100 animate-float-slow">
              <div className="flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-5xl text-gray-400">push_pin</span>
                <span className="text-xs text-gray-400 font-bold uppercase font-heading">Pinterest</span>
              </div>
            </div>
            <div className="absolute top-[40%] left-[5%] z-10 transform scale-75 blur-[2px] opacity-60">
              <div className="flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-gray-600">movie</span>
                <span className="text-xs text-gray-600 font-bold uppercase font-heading">IMDb</span>
              </div>
            </div>
            <div className="absolute bottom-[10%] left-[30%] z-10 transform scale-75 blur-[2px] opacity-50">
              <div className="flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-gray-600">travel_explore</span>
                <span className="text-xs text-gray-600 font-bold uppercase font-heading">NatGeo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-30"></div>
        <div className="absolute top-20 left-10 text-white/5 text-9xl font-bold font-logo select-none animate-float-slow opacity-20 rotate-12 blur-sm">{`{ }`}</div>
        <div className="absolute bottom-40 right-10 text-primary/5 text-9xl font-bold font-logo select-none animate-float-medium opacity-20 -rotate-12 blur-sm">#</div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Batteries Included.</h2>
            <p className="text-xl text-gray-400 max-w-2xl lg:mx-0 mx-auto">Django ships with a powerful standard library that abstracts away the boring parts of web development.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-3 flex flex-col gap-8 order-2 lg:order-1">
              <div className="group cursor-default">
                <div className="flex items-center gap-3 mb-2 text-primary">
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">admin_panel_settings</span>
                  <h3 className="text-xl font-heading font-bold text-white">Authentication</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed pl-9 border-l border-white/10 group-hover:border-primary/50 group-hover:text-gray-300 transition-colors">
                  Secure user accounts, groups, permissions, and cookie-based user sessions out of the box.
                </p>
              </div>
              <div className="group cursor-default">
                <div className="flex items-center gap-3 mb-2 text-teal-400">
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">dashboard</span>
                  <h3 className="text-xl font-heading font-bold text-white">Admin Interface</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed pl-9 border-l border-white/10 group-hover:border-teal-400/50 group-hover:text-gray-300 transition-colors">
                  A production-ready administrative interface generated automatically from your models.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div className="aspect-square relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-radial from-primary/10 to-transparent opacity-50 blur-3xl"></div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-teal-500/20 rounded-full blur-md animate-float-fast"></div>
                <div className="absolute bottom-10 -left-8 w-8 h-8 bg-primary/20 rounded-full blur-md animate-float-slow"></div>
                <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-surface-dark group" data-alt="3D abstract render">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-primary/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 border border-teal-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[120px] text-white/10 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] animate-pulse">construction</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3 flex flex-col gap-8 order-3">
              <div className="group cursor-default">
                <div className="flex items-center gap-3 mb-2 text-blue-400">
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">database</span>
                  <h3 className="text-xl font-heading font-bold text-white">Powerful ORM</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed pl-9 border-l border-white/10 group-hover:border-blue-400/50 group-hover:text-gray-300 transition-colors">
                  Define your data models in Python. You get a rich, dynamic database-access API for free.
                </p>
              </div>
              <div className="group cursor-default">
                <div className="flex items-center gap-3 mb-2 text-purple-400">
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">history</span>
                  <h3 className="text-xl font-heading font-bold text-white">Migrations</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed pl-9 border-l border-white/10 group-hover:border-purple-400/50 group-hover:text-gray-300 transition-colors">
                  Propagate changes you make to your models into your database schema automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background-dark relative">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-16 text-center">Core Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[500px] md:h-auto">
            <div className="group relative w-full h-[360px] rounded-2xl border border-white/10 bg-[#020503] overflow-hidden">
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-background-dark schematic-bg p-8">
                <div className="w-full h-full flex flex-col items-center justify-center border border-primary/20 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5"></div>
                  <div className="grid grid-cols-2 gap-4 w-3/4">
                    <div className="h-12 border border-primary/40 rounded bg-primary/10 flex items-center justify-center text-primary text-xs font-mono">Input</div>
                    <div className="h-12 border border-primary/40 rounded bg-primary/10 flex items-center justify-center text-primary text-xs font-mono">Process</div>
                    <div className="col-span-2 h-12 border border-primary/60 rounded bg-primary/20 flex items-center justify-center text-white text-xs font-mono shadow-[0_0_15px_rgba(23,207,84,0.3)]">Single Source of Truth</div>
                  </div>
                  <p className="mt-6 text-primary/80 font-mono text-xs tracking-widest uppercase">Process_Optimization_V2.0</p>
                </div>
              </div>
              <div className="absolute inset-0 z-10 bg-surface-lid glass-card-gradient p-10 flex flex-col justify-between transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full border-b border-primary/30">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl font-heading font-bold text-white">Don&apos;t Repeat Yourself</h3>
                    <span className="material-symbols-outlined text-5xl text-primary opacity-50">content_copy</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed font-sans">
                    Every distinct concept and piece of data should live in exactly one place. Redundancy is bad. Normalization is good.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-primary/60 uppercase tracking-widest">
                  <span>Hover to inspect</span>
                  <span className="material-symbols-outlined text-sm animate-bounce">arrow_downward</span>
                </div>
              </div>
            </div>
            <div className="group relative w-full h-[360px] rounded-2xl border border-white/10 bg-[#020503] overflow-hidden">
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-background-dark schematic-bg p-8">
                <div className="w-full h-full flex flex-col items-center justify-center border border-teal-500/20 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-teal-500/5"></div>
                  <div className="flex flex-col gap-2 w-3/4 items-center">
                    <div className="w-full h-1 bg-teal-500/30 rounded"></div>
                    <div className="w-full h-1 bg-teal-500/30 rounded"></div>
                    <div className="w-full p-3 border border-teal-500 rounded bg-teal-500/10 text-teal-300 font-mono text-xs text-center shadow-[0_0_15px_rgba(20,184,166,0.2)]">
                      explicit_config = True
                    </div>
                    <div className="w-full h-1 bg-teal-500/30 rounded"></div>
                  </div>
                  <p className="mt-6 text-teal-400/80 font-mono text-xs tracking-widest uppercase">No_Magic_Found</p>
                </div>
              </div>
              <div className="absolute inset-0 z-10 bg-surface-lid glass-panel p-10 flex flex-col justify-between transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full border-b border-white/10 group-hover:border-teal-400/30">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl font-heading font-bold text-white">Explicit is Better</h3>
                    <span className="material-symbols-outlined text-5xl text-teal-400 opacity-50">visibility</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed font-sans">
                    Magic shouldn&apos;t happen too much. Django believes that explicit code is easier to understand and debug.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest">
                  <span>Reveal internals</span>
                  <span className="material-symbols-outlined text-sm animate-bounce">arrow_downward</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 group relative w-full h-[400px] rounded-2xl border border-white/10 bg-[#020503] overflow-hidden">
              <div className="absolute inset-0 z-0 flex items-center justify-center bg-background-dark schematic-bg p-8">
                <div className="w-full h-full flex items-center justify-between px-12 border border-white/5 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-blue-500/5"></div>
                  <div className="flex items-center gap-4 text-center">
                    <div className="p-4 rounded border border-blue-500/40 bg-blue-500/10 text-blue-300 font-mono text-xs shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                      <span className="block text-lg mb-1 material-symbols-outlined">database</span>
                      Model
                    </div>
                    <div className="w-12 h-0.5 bg-gray-700 relative"><div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-gray-700 rotate-45"></div></div>
                    <div className="p-4 rounded border border-red-500/40 bg-red-500/10 text-red-300 font-mono text-xs shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                      <span className="block text-lg mb-1 material-symbols-outlined">settings</span>
                      View
                    </div>
                    <div className="w-12 h-0.5 bg-gray-700 relative"><div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-gray-700 rotate-45"></div></div>
                    <div className="p-4 rounded border border-yellow-500/40 bg-yellow-500/10 text-yellow-300 font-mono text-xs shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                      <span className="block text-lg mb-1 material-symbols-outlined">html</span>
                      Template
                    </div>
                  </div>
                  <div className="hidden md:block font-mono text-xs text-gray-500">
                    Request / Response Cycle
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 z-10 bg-surface-lid glass-panel p-10 flex flex-col md:flex-row gap-8 items-center transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full border-b border-white/10">
                <div className="flex-1">
                  <h3 className="text-3xl font-heading font-bold text-white mb-4">MTV Architecture</h3>
                  <p className="text-gray-300 leading-relaxed mb-6 font-sans">
                    Django follows the Model-Template-View pattern. It cleanly separates data access logic, business logic, and presentation logic.
                  </p>
                  <ul className="space-y-3 text-sm text-gray-400 font-accent">
                    <li className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      Model: Data access layer
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                      Template: Presentation layer
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      View: Business logic layer
                    </li>
                  </ul>
                </div>
                <div className="flex-1 w-full bg-black/60 rounded-xl p-6 border border-white/5 font-mono text-sm shadow-inner transform group-hover:scale-95 transition-transform duration-500">
                  <div className="text-blue-300 mb-2"># models.py</div>
                  <div className="text-gray-400 mb-4">class Article(models.Model): ...</div>
                  <div className="text-red-300 mb-2"># views.py</div>
                  <div className="text-gray-400 mb-4">def article_detail(request, id): ...</div>
                  <div className="text-yellow-300 mb-2"># template.html</div>
                  <div className="text-gray-400">&lt;h1&gt;{`{{ article.title }}`}&lt;/h1&gt;</div>
                </div>
                <div className="absolute bottom-6 right-8 flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest md:hidden">
                  <span>Tap to view cycle</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#020805] pt-20 pb-10 border-t border-white/5 font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-primary/10 p-1.5 rounded">
                  <span className="text-primary font-bold text-lg font-logo">dj</span>
                </div>
                <h2 className="text-xl font-bold text-white font-logo lowercase">django</h2>
              </div>
              <p className="text-gray-500 max-w-sm mb-6">
                Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design.
              </p>
              <div className="flex gap-4">
                <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-all" href="#">
                  <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fillRule="evenodd"></path></svg>
                </a>
                <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-all" href="#">
                  <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                </a>
              </div>
            </div>
            <div className="col-span-1">
              <h3 className="text-white font-bold mb-6 font-heading">Resources</h3>
              <ul className="space-y-4 text-sm text-gray-500 font-accent">
                <li><a className="hover:text-primary transition-colors" href="#">Documentation</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">News</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Community</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Code</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Issues</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">About</a></li>
              </ul>
            </div>
            <div className="col-span-1">
              <h3 className="text-white font-bold mb-6 font-heading">Fundraising</h3>
              <ul className="space-y-4 text-sm text-gray-500 font-accent">
                <li><a className="hover:text-primary transition-colors" href="#">Donate</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Corporate members</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Official merchandise</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Django Software Foundation</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-accent">
            <p>© 2024 Django Software Foundation.</p>
            <div className="flex gap-6">
              <a className="hover:text-gray-400" href="#">Privacy Policy</a>
              <a className="hover:text-gray-400" href="#">Trademarks</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
