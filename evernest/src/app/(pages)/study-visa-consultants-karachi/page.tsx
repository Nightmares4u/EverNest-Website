import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, CheckCircle2, GraduationCap, Briefcase, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FinalCTA } from "@/components/sections/FinalCTA"
import { CinematicPageHero } from "@/components/shared/CinematicPageHero"
import { JsonLd } from "@/components/shared/JsonLd"
import { siteConfig } from "@/data/site"
import { officeMedia } from "@/data/office-media"
import { studyVisasData } from "@/data/study-visas"
import type { FaqItem } from "@/data/types"
import { buildMetadata, absoluteUrl, SITE_URL } from "@/lib/metadata"
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema"

const PATH = "/study-visa-consultants-karachi"

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Study Abroad Consultants in Karachi",
    description:
      "Speak with EverNest's Karachi team about study destinations, university applications, scholarships and student visa preparation. Book a consultation.",
    path: PATH,
    keywords: [
      "study visa consultants in Karachi",
      "immigration consultants in Karachi",
      "best consultants in Karachi",
      "study abroad consultants Karachi",
      "student visa consultants Karachi",
      "EverNest Consultants Karachi",
    ],
  }),
  title: { absolute: "Study Abroad Consultants in Karachi | EverNest" },
}

const services = [
  {
    title: "University & Course Selection",
    desc: "Shortlisting that matches your academic record, budget, and target country rather than whichever university pays the highest commission.",
  },
  {
    title: "Admission & Documentation",
    desc: "Statement of Purpose, transcripts, recommendation letters, and application filing prepared and checked before submission.",
  },
  {
    title: "Student Visa Filing",
    desc: "Complete visa file preparation, financial documentation, and interview preparation for your chosen destination.",
  },
  {
    title: "Immigration & Work Permits",
    desc: "Skilled migration and work permit pathways including Canada Express Entry and US employment routes, filed through licensed partners.",
  },
  {
    title: "Scholarship Guidance",
    desc: "Identifying the funding you are actually eligible for and preparing a competitive application for it.",
  },
  {
    title: "Pre-Departure Support",
    desc: "Accommodation guidance, travel planning, and briefings so you land prepared rather than improvising.",
  },
]

const selectionCriteria = [
  {
    title: "Check who they are accredited by",
    desc: "Ask which bodies certify the consultancy and verify it with the body directly. Our affiliations are listed at the top of this page and on our credentials page.",
  },
  {
    title: "Ask how they choose universities",
    desc: "A good consultant starts from your grades, budget, and career goal, and can explain why each university is on your shortlist. Be wary of anyone who names a single university before reading your transcripts.",
  },
  {
    title: "Get the scope of service in writing",
    desc: "Know exactly what is covered: admissions, visa filing, interview preparation, pre-departure support. Ask what happens if an application is refused.",
  },
  {
    title: "Ask about past cases for your destination",
    desc: "Visa rules differ by country. Ask for recent outcomes for the country and course level you are applying to, and read our success stories for examples.",
  },
  {
    title: "Visit the office in person",
    desc: "A registered office with named advisors you can meet is a basic test of accountability. Ours is on Shahrah-e-Faisal, and the first evaluation is free.",
  },
]

const faq: FaqItem[] = [
  {
    q: "How do I choose a study abroad consultant in Karachi?",
    a: "Compare consultants on accreditation, how they build your university shortlist, what is written into the service scope, and their experience with your target country. Visit the office and meet the advisor who will handle your file before you pay anything.",
  },
  {
    q: "What does a study abroad consultant do for Karachi students?",
    a: "A consultant evaluates your profile, shortlists universities and courses, prepares admission applications and your Statement of Purpose, files the student visa, and briefs you before departure. The final decision on admission and visa always rests with the university and the embassy.",
  },
  {
    q: "Where is the EverNest Consultants office in Karachi?",
    a: `Our Karachi office is at ${siteConfig.pakistanOffice.address} It sits on Shahrah-e-Faisal in SMCHS, which is reachable from most parts of the city. Call or WhatsApp ${siteConfig.contact.phone} before visiting so an advisor is free when you arrive.`,
  },
  {
    q: "Do you charge for the first consultation?",
    a: "No. The initial profile evaluation is free. We review your academic record, budget, and target country, and tell you honestly which destinations you are a realistic candidate for before you commit to anything.",
  },
  {
    q: "Which countries can you help me apply to from Karachi?",
    a: `We handle study visa applications for ${Object.keys(studyVisasData).length} destinations, including the UK, Canada, Australia, Italy, Germany, France, Ireland, and the USA, plus immigration and work permit pathways for Canada, the US, the UK, Australia, and the EU.`,
  },
  {
    q: "How long has EverNest been operating in Pakistan?",
    a: `EverNest Consultants has been operating since ${siteConfig.registeredYear}, which is over 13 years of case experience. The legal entity is ${siteConfig.legalName}, and we hold ${siteConfig.affiliations.join(", ")} affiliations.`,
  },
  {
    q: "Do I need IELTS before I come to see you?",
    a: "Not necessarily. Several destinations we work with — including Georgia, Uzbekistan, and some programs in Malaysia and Cyprus — do not require IELTS for most courses, and some universities elsewhere accept proof of English-medium education instead. Come in first and we will tell you whether you need the test at all.",
  },
]

/**
 * LocalBusiness markup for the Karachi office specifically. The sitewide
 * Organization schema in the root layout covers the company; this page needs
 * a place-specific entity to be a candidate for local results.
 */
function buildKarachiLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}${PATH}#localbusiness`,
    name: `${siteConfig.name} — Karachi Office`,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    url: absoluteUrl(PATH),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Office #912 Portway Trade Center (PTC) - Business Center, SMCHS, Shahrah-e-Faisal",
      addressLocality: "Karachi",
      addressRegion: "Sindh",
      addressCountry: "PK",
    },
    areaServed: { "@type": "City", name: "Karachi" },
    knowsLanguage: ["en", "ur"],
  }
}

export default function StudyVisaConsultantsKarachiPage() {
  const destinations = Object.entries(studyVisasData)

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Study Visa Consultants in Karachi", path: PATH },
    ]),
    buildKarachiLocalBusinessSchema(),
    buildFaqSchema(faq, absoluteUrl(PATH)),
  ]

  return (
    <>
      <JsonLd data={structuredData} />

      <CinematicPageHero
        variant="study"
        eyebrow="Karachi"
        icon={<MapPin className="h-7 w-7" />}
        title={
          <>
            Study Visa &amp; Immigration Consultants in{" "}
            <span className="text-brand-red">Karachi</span>
          </>
        }
        subtitle={`EverNest Consultants has guided students out of Karachi since ${siteConfig.registeredYear}. Our office on Shahrah-e-Faisal handles university selection, admissions, and student visa filing for ${destinations.length} destinations — starting with a free profile evaluation.`}
        chips={siteConfig.affiliations}
        ctas={[
          { href: "/contact", label: "Book a free consultation", variant: "primary" },
          { href: `tel:${siteConfig.contact.phoneHref}`, label: "Call the Karachi office", variant: "secondary", external: true },
        ]}
        stats={[
          { value: "13+ Years", label: "Operating since 2013" },
          { value: `${destinations.length}`, label: "Study destinations" },
          { value: "500+", label: "Institutional partners" },
        ]}
        visualLabel="Karachi office"
      />

      {/* Office details */}
      <section className="py-20 bg-brand-neutral">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-16">
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-6">
                  Visit Our Karachi Office
                </h2>
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-border-subtle shadow-sm space-y-5">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-brand-red mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-brand-blue mb-1">Address</h3>
                      <p className="text-foreground/75 leading-relaxed">
                        {siteConfig.pakistanOffice.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-brand-red mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-brand-blue mb-1">Phone &amp; WhatsApp</h3>
                      <a
                        href={`tel:${siteConfig.contact.phoneHref}`}
                        className="text-foreground/75 hover:text-brand-red transition-colors"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-5 w-5 text-brand-red mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-brand-blue mb-1">Email</h3>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-foreground/75 hover:text-brand-red transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/60 border-t border-border-subtle pt-5">
                    We also run a {siteConfig.offices[0].city} office and global desks in
                    North America and Europe, so your case stays supported after you fly out.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6 mt-6">
                  {officeMedia
                    .filter((item) => item.branch === "Karachi")
                    .map((item) => (
                      <figure key={item.id} className="bg-white rounded-2xl border border-border-subtle shadow-sm overflow-hidden">
                        <div className="relative h-56 w-full">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="p-4 text-sm text-foreground/70 leading-relaxed">
                          {item.caption}
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </div>

              {/* Counselling team */}
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-3">
                  What our Karachi counselling team handles
                </h2>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  The Karachi team handles profile evaluation, university and course
                  shortlisting, admission and Statement of Purpose preparation, student
                  visa filing and interview preparation, and pre-departure support.
                  EverNest Consultants is British Council certified, and the first
                  profile evaluation is free. Visit the office and meet the advisor who
                  will handle your file before you pay anything.
                </p>
              </div>

              {/* Selection criteria */}
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-3">
                  How to choose study abroad consultants in Karachi
                </h2>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  Karachi has many consultancies, and the fee you pay matters less than what you
                  get for it. Use these five checks on any consultant you are considering,
                  including us.
                </p>
                <ol className="space-y-4">
                  {selectionCriteria.map((item, i) => (
                    <li
                      key={item.title}
                      className="bg-white p-6 rounded-xl border border-border-subtle shadow-sm flex gap-4"
                    >
                      <span className="h-8 w-8 flex-shrink-0 rounded-full bg-brand-blush text-brand-red font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-brand-blue mb-2">{item.title}</h3>
                        <p className="text-foreground/70 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Services */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-full bg-brand-blush flex items-center justify-center text-brand-red">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-brand-blue">
                    What we handle for Karachi students
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <div
                      key={service.title}
                      className="bg-white p-6 rounded-xl border border-border-subtle shadow-sm"
                    >
                      <h3 className="font-bold text-brand-blue mb-3 text-lg">{service.title}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Destinations */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-full bg-brand-blush flex items-center justify-center text-brand-red">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-brand-blue">
                    Explore Study Destinations
                  </h2>
                </div>
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-border-subtle shadow-sm">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {destinations.map(([slug, data]) => (
                      <Link
                        key={slug}
                        href={`/study-visas/${slug}`}
                        className="flex items-center text-foreground/80 hover:text-brand-red transition-colors py-1"
                      >
                        <CheckCircle2 className="h-4 w-4 text-brand-red mr-2 flex-shrink-0" />
                        <span className="text-sm font-medium">Study in {data.name}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-border-subtle">
                    <Link
                      href="/immigration"
                      className="text-brand-blue font-semibold hover:text-brand-red transition-colors text-sm"
                    >
                      Looking to migrate rather than study? See immigration pathways &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              {/* Consultation process */}
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-3">
                  How Your Consultation Works
                </h2>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  Every case follows the same sequence, so you always know what comes
                  next.
                </p>
                <ol className="space-y-4">
                  {[
                    { title: "Free profile evaluation", desc: "We review your academic record, budget, and target country, and tell you honestly which destinations you are a realistic candidate for before you commit to anything." },
                    { title: "University and course shortlist", desc: "Shortlisting that matches your academic record, budget, and target country rather than whichever university pays the highest commission." },
                    { title: "Application and SOP preparation", desc: "Statement of Purpose, transcripts, recommendation letters, and application filing prepared and checked before submission." },
                    { title: "Visa filing and interview preparation", desc: "Complete visa file preparation, financial documentation, and interview preparation for your chosen destination." },
                    { title: "Pre-departure support", desc: "Accommodation guidance, travel planning, and briefings so you land prepared rather than improvising." },
                  ].map((step, i) => (
                    <li
                      key={step.title}
                      className="bg-white p-6 rounded-xl border border-border-subtle shadow-sm flex gap-4"
                    >
                      <span className="h-8 w-8 flex-shrink-0 rounded-full bg-brand-blush text-brand-red font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-brand-blue mb-2">{step.title}</h3>
                        <p className="text-foreground/70 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Student experiences */}
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-3">
                  Karachi Student Experiences
                </h2>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  Outcomes vary by profile, destination, and course, and the final
                  decision on admission and visa always rests with the university and
                  the embassy. Read examples of students we have guided on our{" "}
                  <Link href="/success-stories" className="text-brand-red font-semibold hover:text-brand-blue transition-colors">
                    success stories
                  </Link>{" "}
                  page, and ask us about recent outcomes for your destination and
                  course level when you visit.
                </p>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {faq.map((item, i) => (
                    <details
                      key={i}
                      className="group bg-white rounded-xl border border-border-subtle overflow-hidden"
                    >
                      <summary className="flex items-center justify-between p-5 cursor-pointer bg-white hover:bg-brand-ice/30 transition-colors list-none font-bold text-brand-blue">
                        {item.q}
                        <ChevronDown className="h-5 w-5 text-brand-blue/50 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="p-5 pt-0 text-foreground/70 text-sm leading-relaxed border-t border-border-subtle/50 mt-2">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-white rounded-2xl p-8 border border-border-subtle shadow-card">
                <h2 className="text-2xl font-display font-bold text-brand-blue mb-4">
                  Book an Appointment
                </h2>
                <p className="text-foreground/70 mb-8">
                  Tell us your grades, budget, and where you want to go. We will tell you which
                  destinations you are a realistic candidate for — before you spend anything.
                </p>
                <div className="space-y-4">
                  <Button asChild className="w-full" size="lg">
                    <Link href="/contact">Book Free Consultation</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full" size="lg">
                    <a href={`tel:${siteConfig.contact.phoneHref}`}>{siteConfig.contact.phone}</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
