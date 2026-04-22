import { useState } from 'react'

type Page = 'home' | 'about' | 'consultation' | 'software' | 'careers'

type Service = {
  title: string
  description: string
}

type SoftwareTool = {
  name: string
  description: string
}

export default function BusinessWebsite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePage, setActivePage] = useState<Page>('home')

  const services: Service[] = [
    {
      title: 'Mechanical Engineering Design',
      description:
        'Custom mechanical engineering solutions including equipment layouts, component design, fabrication drawings, and practical problem solving for small businesses and larger industrial projects.',
    },
    {
      title: 'Civil Engineering Support',
      description:
        'Site planning, infrastructure coordination, and civil design assistance for construction and development projects using practical field knowledge and modern design tools.',
    },
    {
      title: 'Consultation & Design Services',
      description:
        'One-on-one consultation and professional design support that helps clients move from concept to a buildable, clearly documented solution.',
    },
  ]

  const softwareTools: SoftwareTool[] = [
    {
      name: 'Fusion',
      description:
        'Integrated CAD, CAM, and product development platform used for concept design, modeling, prototyping, and fabrication-ready workflows.',
    },
    {
      name: 'SolidWorks',
      description:
        '3D modeling, component design, assemblies, and fabrication-oriented engineering development.',
    },
    {
      name: 'AutoCAD',
      description:
        '2D drafting, design documentation, layouts, and construction-ready drawing development.',
    },
    {
      name: 'Revit',
      description:
        'Building system coordination, model-based design workflows, and project visualization support.',
    },
    {
      name: 'Civil 3D',
      description:
        'Civil design support, site-related drafting, infrastructure layouts, and grading-based workflows.',
    },
    {
      name: 'Rhino 3D',
      description:
        'Flexible 3D modeling for conceptual development, custom geometry, visualization, and design studies.',
    },
    {
      name: 'ArcGIS',
      description:
        'Mapping, spatial analysis, site context evaluation, and geographic data support for planning and civil work.',
    },
    {
      name: 'HEC-RAS',
      description:
        'Hydraulic modeling and water surface profile analysis for drainage, floodplain, and channel-related evaluations.',
    },
    {
      name: 'STAAD',
      description:
        'Structural analysis and engineering evaluation for support systems, frames, and load-based design studies.',
    },
    {
      name: 'Hydro-Win',
      description:
        'Hydrologic and water-related modeling support for infrastructure and environmental project needs.',
    },
  ]

  const consultationSteps: string[] = [
    'Discuss project goals, scope, and business needs',
    'Review concepts, constraints, and available information',
    'Recommend the right engineering approach and design path',
    'Develop practical next steps for design, coordination, or documentation',
  ]

  const heroImage = '/images/new-orleans-engineering.png'

  const setPage = (page: Page) => {
    setActivePage(page)
    setMenuOpen(false)
  }

  const NavButton = ({ page, label }: { page: Page; label: string }) => (
    <button
      onClick={() => setPage(page)}
      className={`transition hover:text-slate-600 ${
        activePage === page ? 'font-semibold text-slate-900' : 'text-slate-700'
      }`}
      type="button"
    >
      {label}
    </button>
  )

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <button
            onClick={() => setPage('home')}
            className="text-left"
            type="button"
          >
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 64 64"
                className="h-6 w-6 fill-black"
                aria-hidden="true"
              >
                <path d="M10 38c0-10 7-18 16-18 3 0 6 1 8 3 2-2 5-3 8-3 9 0 16 8 16 18 0 6-3 11-7 14-3 2-7 4-17 4s-14-2-17-4c-4-3-7-8-7-14z" />
                <circle cx="26" cy="34" r="2" />
                <circle cx="38" cy="34" r="2" />
              </svg>
              <p className="text-lg font-bold tracking-tight">Buddy Design Services</p>
            </div>
            <p className="text-sm text-slate-500">Professional • Reliable • Gulf Coast</p>
          </button>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <NavButton page="home" label="Home" />
            <NavButton page="about" label="About Us" />
            <NavButton page="consultation" label="Schedule Consultation" />
            <NavButton page="software" label="Software Capabilities" />
            <NavButton page="careers" label="Careers" />
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setPage('consultation')}
              className="hidden rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 md:block"
              type="button"
            >
              Get a Quote
            </button>
            <button
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 md:hidden"
              aria-label="Open menu"
              type="button"
            >
              ☰
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <NavButton page="home" label="Home" />
              <NavButton page="consultation" label="Schedule Consultation" />
              <NavButton page="software" label="Software Capabilities" />
              <NavButton page="careers" label="Careers" />
            </div>
          </div>
        )}
      </header>

      <main>
        {activePage === 'home' && (
          <>
            <section className="relative overflow-hidden">
              <div className="absolute inset-0">
                <img
                  src={heroImage}
                  alt="New Orleans engineering themed skyline"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/45" />
              </div>

              <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
                <div className="flex flex-col justify-center">
                  <span className="mb-4 inline-flex w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm font-medium text-white shadow-sm backdrop-blur-sm">
                    Engineering support across the Gulf Coast region
                  </span>
                  <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Custom engineering solutions for small and large projects
                  </h1>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100">
                    Buddy Design Services provides custom engineering solutions for
                    small and large projects with a focus on small business
                    solutions. We offer mechanical and civil engineering services,
                    one-on-one consultation, and design support using trusted
                    industry software.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <button
                      onClick={() => setPage('consultation')}
                      className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
                      type="button"
                    >
                      Schedule Consultation
                    </button>
                  </div>
                  <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-sm">
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-sm backdrop-blur-sm">
                      <p className="text-2xl font-bold">25</p>
                      <p className="mt-1 text-slate-200">Years Combined Experience</p>
                    </div>
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-sm backdrop-blur-sm">
                      <p className="text-2xl font-bold">2</p>
                      <p className="mt-1 text-slate-200">Core Engineering Disciplines</p>
                    </div>
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-sm backdrop-blur-sm">
                      <p className="text-2xl font-bold">Gulf Coast</p>
                      <p className="mt-1 text-slate-200">Regional Support</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="w-full max-w-xl rounded-[2rem] border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-md">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                        <p className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                          Trusted Expertise
                        </p>
                        <p className="mt-3 text-xl font-bold">
                          Mechanical and civil engineering support
                        </p>
                      </div>
                      <div className="rounded-2xl bg-slate-900/70 p-6 text-white">
                        <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">
                          Client Focused
                        </p>
                        <p className="mt-3 text-xl font-bold">
                          Practical solutions for real-world projects
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm sm:col-span-2">
                        <p className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                          About Buddy Design Services
                        </p>
                        <p className="mt-3 text-base leading-7 text-slate-100">
                          Many of our engineers have backgrounds in aerospace and
                          government infrastructure projects. With a combined 25
                          years of experience in engineering and project management,
                          we help clients move from concept to coordinated,
                          practical solutions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Services
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  What Buddy Design Services offers
                </h2>
                <p className="mt-4 text-lg text-slate-600">
                  We provide custom engineering solutions for small businesses,
                  industrial clients, and larger projects throughout the Gulf Coast
                  region.
                </p>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {services.map((service) => (
                  <div
                    key={service.title}
                    className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="mt-4 leading-7 text-slate-600">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-slate-50">
              <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Contact
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    Let’s talk about your project
                  </h2>
                  <p className="mt-4 text-lg leading-8 text-slate-600">
                    Reach out for one-on-one consultation, design support, and
                    custom engineering solutions for your next project.
                  </p>
                </div>
                <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Phone</p>
                      <p className="mt-1 text-lg font-semibold">(504) 756-0301</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">Email</p>
                      <p className="mt-1 break-all text-lg font-semibold">
                        Nolawillb@buddydesignsolutions.com
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">Region</p>
                      <p className="mt-1 text-lg font-semibold">
                        Serving the Gulf Coast Region
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'about' && (
          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">About Us</p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">About Buddy Design Services</h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Buddy Design Services provides practical engineering solutions for businesses and organizations across the Gulf Coast region. Our focus is helping clients move from early ideas to clear, buildable designs that support real-world construction, fabrication, and implementation.

                The company actively seeks to serve a wide range of industries by identifying and cultivating engineering talent from diverse professional backgrounds. By bringing together individuals with experience across multiple technical disciplines, Buddy Design Services is able to approach problems from different perspectives and develop innovative, well‑rounded solutions tailored to each client’s needs.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-semibold">Our Experience</h2>
                <p className="mt-4 leading-7 text-slate-600">
                  Our team brings a combined 25 years of engineering and project management experience. Many of the engineers associated with Buddy Design Services have backgrounds in aerospace systems, infrastructure development, and complex government projects.
                </p>
                <p className="mt-4 leading-7 text-slate-600">
                  This background allows us to approach projects with a strong focus on reliability, practical implementation, and disciplined engineering methods while still supporting the flexibility needed for small business projects.
                </p>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-semibold">Our Approach</h2>
                <p className="mt-4 leading-7 text-slate-600">
                  We believe engineering should be practical, understandable, and focused on helping clients move forward with confidence. Our approach combines modern engineering software with hands-on problem solving to deliver clear and actionable results.
                </p>
                <p className="mt-4 leading-7 text-slate-600">
                  Whether supporting mechanical systems, civil site work, or concept development, our goal is always to create solutions that work in the field and support long-term project success.
                </p>
              </div>
            </div>

            <div className="mt-12 rounded-[2rem] bg-slate-50 p-10">
              <h2 className="text-2xl font-semibold">Serving the Gulf Coast Region</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Buddy Design Services supports clients throughout the Gulf Coast with engineering consultation, design services, and technical problem solving. Our goal is to provide reliable engineering support to businesses that need practical solutions and responsive service.
              </p>
            </div>
          </section>
        )}

        {activePage === 'consultation' && (
          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Schedule Consultation
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                One-on-one engineering consultation
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Buddy Design Services offers direct consultation for clients who
                need practical engineering guidance, concept development, design
                support, or help defining the right next steps for a project.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-semibold">What to expect</h2>
                <div className="mt-6 space-y-4">
                  {consultationSteps.map((step) => (
                    <div
                      key={step}
                      className="rounded-2xl bg-slate-50 p-4 text-slate-700"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-sm">
                <h2 className="text-2xl font-semibold">Contact to schedule</h2>
                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Phone</p>
                    <p className="mt-1 text-lg font-semibold">(504) 756-0301</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-300">Email</p>
                    <p className="mt-1 break-all text-lg font-semibold">
                      Nolawillb@buddydesignsolutions.com
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-300">
                      Service Area
                    </p>
                    <p className="mt-1 text-lg font-semibold">Gulf Coast Region</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'software' && (
          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Software Capabilities
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                Design tools that support your projects
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Buddy Design Services uses established engineering software to
                support concept development, design documentation, modeling,
                drafting, and coordinated project workflows.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {softwareTools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <h2 className="text-2xl font-semibold">{tool.name}</h2>
                  <p className="mt-4 leading-7 text-slate-600">
                    {tool.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'careers' && (
          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Careers
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                Work with Buddy Design Services
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Buddy Design Services is always interested in connecting with
                talented engineers and technical professionals.
              </p>
            </div>

            <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold">Current Opportunities</h2>
              <p className="mt-4 text-lg leading-7 text-slate-600">
                We are currently not looking to fill any positions. However, if
                you are interested in working with Buddy Design Services in the
                future, please feel free to send your resume and a brief
                introduction.
              </p>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-6">
                  <p className="text-sm font-medium text-slate-500">
                    Send resumes to
                  </p>
                  <p className="mt-2 break-all text-lg font-semibold">
                    Nolawillb@buddydesignsolutions.com
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-6">
                  <p className="text-sm font-medium text-slate-500">
                    Who we’d like to hear from
                  </p>
                  <p className="mt-2 text-slate-700">
                    Civil engineers, mechanical engineers, CAD specialists,
                    technical designers, and experienced engineering consultants.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold">Internship Inquiries</h3>
                  <p className="mt-3 text-slate-600">
                    Students and early-career professionals are welcome to send
                    their information for future consideration.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold">
                    Consultant / Subcontractor Interest
                  </h3>
                  <p className="mt-3 text-slate-600">
                    Independent professionals and specialty consultants may submit
                    qualifications for potential collaboration on future projects.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold">Professional Networking</h3>
                  <p className="mt-3 text-slate-600">
                    A LinkedIn profile or portfolio link can be included along
                    with your resume and introduction.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Buddy Design Services. All rights reserved.</p>
          <p>Serving the Gulf Coast Region</p>
        </div>
      </footer>
    </div>
  )
}
