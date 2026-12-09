import AppLink from "@/components/AppLink";
import Img from "@/components/Img";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import ProjectCard from "@/components/ProjectCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderNote from "@/components/PlaceholderNote";
import ScrollProgress from "@/components/ScrollProgress";
import { IconArrow, IconBond, IconDoc, IconListen, IconSeal, IconSupport, IconTools, IconWave } from "@/components/Icons";
import { services } from "@/content/services";
import { products, productCategories } from "@/content/products";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { href } from "@/lib/paths";

const strengths = [
  { Icon: IconListen, title: "Customer-first recommendations", text: "We ask about your room, your music and your budget before we name a single product." },
  { Icon: IconSeal, title: "Genuine and authorised products", text: "Real brands and real specifications, never vague claims." },
  { Icon: IconTools, title: "Professional installation", text: "Neat workmanship, tested thoroughly and documented for you." },
  { Icon: IconWave, title: "Technical expertise", text: "Properly matched systems, with the reasons explained in plain words." },
  { Icon: IconDoc, title: "Transparent pricing and commitments", text: "Clear prices, inclusions and timelines in every quote, in writing." },
  { Icon: IconSupport, title: "Reliable after-sales support", text: "Calibration, servicing and help whenever your system needs it." },
  { Icon: IconBond, title: "Long-term customer relationships", text: "We follow up after installation and stay with you as your system grows." },
];

const chapters = [
  { id: "top", label: "Welcome" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "why", label: "Why us" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "stories", label: "Client stories" },
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <>
      {/* A/B. Hero */}
      <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-cinema" aria-labelledby="hero-title">
        <div className="hero-media absolute inset-0">
          <Img name="hero" priority sizes="100vw" alt="A dark listening room with a wooden slatted wall, two walnut floor-standing speakers, a turntable and an amplifier with warm-lit meters" className="h-full w-full object-cover object-[18%_50%] md:object-[72%_50%]" />
        </div>
        <div aria-hidden className="hero-scrim absolute inset-0" />
        <div aria-hidden className="hero-word">CINEXPHERE</div>
        <div aria-hidden className="hero-topline container-cx absolute inset-x-0 top-[calc(var(--header-h)+20px)] hidden justify-between md:flex">
          <span>Premium audio &amp; home theatre</span><span>Stereo / Theatre / Installation</span>
        </div>
        <div className="container-cx relative pb-[12vh] pt-40">
          <div className="hero-in max-w-[680px]">
            <p className="eyebrow-cx"><span aria-hidden className="signal-mark" />Designed for sound. Built for listening.</p>
            <h1 id="hero-title" className="t-display mt-6">EXPERIENCE SOUND WITHOUT COMPROMISE.</h1>
            <p className="t-body mt-6 max-w-[520px] text-white">Discover exceptional audio experiences, thoughtfully designed around your space, preferences and lifestyle.</p>
            <ul className="hero-labels mt-8" aria-label="What we do">
              <li>Stereo systems</li><li>Home theatres</li><li>Installation &amp; calibration</li>
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <AppLink href={href("/services")} className="btn btn-primary">Explore Our Services</AppLink>
              <AppLink href={href("/book")} className="link-cx inline-flex items-center gap-2">Book a Listening Session <IconArrow /></AppLink>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute bottom-8 right-[clamp(20px,5vw,64px)] hidden items-center gap-4 md:flex">
          <span className="t-label text-silver">Scroll</span><span className="scroll-cue block h-px w-16 bg-silver" />
        </div>
      </section>
      <ScrollProgress items={chapters} />

      {/* C. Brand introduction */}
      <section id="about" className="section-y" aria-labelledby="intro-title">
        <div className="container-cx grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="zoom-wrap relative aspect-[4/5] lg:col-span-6 lg:aspect-[4/5]" data-reveal="fade">
            <Img name="prod-bookshelf-single" alt="A wood-finish bookshelf speaker with its two drive units, photographed against a soft green backdrop" sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading id="intro-title" label="About Cinexphere" index={1} title="BUILT AROUND THE WAY YOU LISTEN." />
            <div className="t-body mt-8 space-y-5 text-silver" data-reveal>
              <p>Cinexphere is a premium audio and home theatre solutions provider. We design, supply, install and support two-channel stereo and home theatre systems, each one matched to its room and to the person listening in it.</p>
              <p>We begin by listening: to the music and films you love, to how you use the space, and to your budget. Then we recommend genuine products, explain why they suit you, and install them with care.</p>
            </div>
            <figure className="mt-12 border-l border-white pl-6" data-reveal>
              <figcaption className="t-label text-silver">Our commitment</figcaption>
              <blockquote className="t-h2 mt-4">{site.commitment}</blockquote>
            </figure>
            <AppLink href={href("/about")} className="link-cx mt-10 inline-flex items-center gap-2" data-reveal>More about us <IconArrow /></AppLink>
          </div>
        </div>
      </section>

      {/* D. Services */}
      <section id="services" className="section-y border-t border-charcoal" aria-labelledby="services-title">
        <div className="container-cx">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="services-title" label="Our services" index={2} title="EVERYTHING YOUR SYSTEM NEEDS." intro="From the first conversation to years of support, one team takes care of your system." />
            <AppLink href={href("/services")} className="btn btn-secondary self-start lg:self-auto">All services</AppLink>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
            {services.map((s, i) => (
              <div key={s.slug} className={i < 2 ? "lg:col-span-6" : i < 5 ? "lg:col-span-4" : "lg:col-span-6"}>
                <ServiceCard s={s} large={i < 2 || i >= 5} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Featured products */}
      <section id="products" className="section-y border-t border-charcoal" aria-labelledby="products-title">
        <div className="container-cx">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="products-title" label="Products" index={3} title="EQUIPMENT CHOSEN FOR YOUR ROOM." intro="Genuine, authorised audio and AV products, from speakers and subwoofers to amplifiers, receivers and the accessories that complete a system." />
            <AppLink href={href("/products")} className="btn btn-secondary self-start lg:self-auto">View all products</AppLink>
          </div>
          <PlaceholderNote className="mt-10">Product listings are placeholders. Manufacturers, models, specifications and prices will appear here once Cinexphere has supplied and verified them.</PlaceholderNote>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((p) => <li key={p.slug}><ProductCard p={p} /></li>)}
          </ul>
          <nav aria-label="Product categories" className="mt-16">
            <h3 className="t-label text-silver">Browse by category</h3>
            <ul className="mt-6 grid border-t border-charcoal sm:grid-cols-2 lg:grid-cols-4">
              {productCategories.map((c) => (
                <li key={c.slug} className="border-b border-charcoal">
                  <AppLink href={href("/products", { category: c.slug })} className="group flex items-center justify-between gap-4 py-5 pr-4">
                    <span>{c.name}</span><IconArrow className="text-silver transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* F. Why choose Cinexphere */}
      <section id="why" className="section-y border-t border-charcoal" aria-labelledby="why-title">
        <div className="container-cx grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading id="why-title" label="Why Cinexphere" index={4} title="WHY CHOOSE CINEXPHERE?" intro="We speak and act like a trusted audio expert: knowledgeable, calm and honest, never pushy." />
              <div className="zoom-wrap relative mt-12 aspect-[4/5]" data-reveal="fade">
                <Img name="prod-bookshelf-angle" alt="A pair of wood-finish bookshelf speakers seen from a three-quarter angle" sizes="(min-width:1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            </div>
          </div>
          <ul className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {strengths.map(({ Icon, title, text }) => (
              <li key={title} className="border-t border-charcoal py-10" data-reveal>
                <Icon size={32} className="text-white" />
                <h3 className="t-h3 mt-6">{title}</h3>
                <p className="mt-3 text-silver">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* G. Projects */}
      <section id="projects" className="section-y border-t border-charcoal" aria-labelledby="projects-title">
        <div className="container-cx">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="projects-title" label="Projects" index={5} title="INSTALLATIONS, ROOM BY ROOM." intro="Residential audio, dedicated home theatres and stereo listening rooms, each designed around the people who use them." />
            <AppLink href={href("/projects")} className="btn btn-secondary self-start lg:self-auto">View the portfolio</AppLink>
          </div>
          <PlaceholderNote className="mt-10">Our portfolio of completed installations is being prepared. The entries below are sample layouts with illustrative renders, not completed client projects.</PlaceholderNote>
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {projects.map((p) => <li key={p.slug}><ProjectCard p={p} /></li>)}
          </ul>
        </div>
      </section>

      {/* H. Process */}
      <section id="process" className="section-y border-t border-charcoal" aria-labelledby="process-title">
        <div className="container-cx">
          <SectionHeading id="process-title" label="Our process" index={6} title="FOUR STAGES. ONE TEAM." intro="A simple, transparent journey from first conversation to long-term care." />
          <div className="mt-16"><ProcessTimeline /></div>
        </div>
      </section>

      {/* I. Testimonials */}
      <section id="stories" className="section-y bg-charcoal" aria-labelledby="voices-title">
        <div className="container-cx grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow-cx text-white" data-reveal><span className="index">07 /</span> Client stories</p>
            <h2 id="voices-title" className="t-display mt-5" data-reveal>IN OUR CLIENTS&apos; WORDS.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <p aria-hidden className="font-heading text-[96px] leading-none text-silver">“</p>
            <p className="t-h2 -mt-6">Client feedback will appear here, published only with each client&apos;s permission.</p>
            <p className="t-body mt-6 text-silver">We will show names and photographs only when clients have agreed to it. Until then, we would rather show nothing than show something that isn&apos;t real.</p>
            <AppLink href={href("/contact", { topic: "Feedback on our service" })} className="link-cx mt-8 inline-flex items-center gap-2">Worked with us? Share your experience <IconArrow /></AppLink>
          </div>
        </div>
      </section>

      {/* J. Final CTA */}
      <CTASection />
    </>
  );
}
