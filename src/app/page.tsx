import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  ClipboardList,
  PanelsTopLeft,
  Headset,
  Layers,
  NotebookPen,
  MapPin,
  Phone,
  Mail,
  Clock,
  Plus,
} from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa6";
import {
  studio,
  services,
  benefits,
  stats,
  photos,
  verifiedReviews,
  faqs,
  navigation,
  comparison,
} from "@/config/studio";
import { Header, Brand } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Gallery, Comparison } from "@/components/Gallery";
import { Reviews, Stats, Process, Reveal } from "@/components/Details";
import { Chat } from "@/components/Enquiry";
import { Consultation } from "@/components/Form";
import { Photo } from "@/components/Photo";

function Social() {
  return (
    <div className="flex gap-4">
      {studio.instagram && (
        <a href={studio.instagram} aria-label="Instagram">
          <FaInstagram size={19} />
        </a>
      )}
      {studio.facebook && (
        <a href={studio.facebook} aria-label="Facebook">
          <FaFacebookF size={18} />
        </a>
      )}
    </div>
  );
}
function ContactInfo() {
  return (
    <address>
      <span>
        <MapPin />
        {[studio.address, studio.city, studio.state, "India"]
          .filter(Boolean)
          .join(", ")}
      </span>
      {studio.phone && (
        <a href={"tel:" + studio.phone}>
          <Phone />
          {studio.phone}
        </a>
      )}
      {studio.email && (
        <a href={"mailto:" + studio.email}>
          <Mail />
          {studio.email}
        </a>
      )}
      {studio.hours && (
        <span>
          <Clock />
          {studio.hours}
        </span>
      )}
      <Chat>
        <FaWhatsapp />
        Chat on WhatsApp
      </Chat>
    </address>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footerGrid">
          <div>
            <Brand />
            <p>{studio.tagline}</p>
            <Social />
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            {navigation.map(([id, title]) => (
              <a key={id} href={"#" + id}>
                {title}
              </a>
            ))}
            <a href="#faq">FAQs</a>
          </nav>
          <div>
            <h3>Services</h3>
            {services.map((s) => (
              <Chat key={s.name} request={{ kind: "service", name: s.name }}>
                {s.name}
              </Chat>
            ))}
          </div>
          <div>
            <h3>Contact Us</h3>
            <ContactInfo />
          </div>
        </div>
        <div className="legal flex flex-wrap items-center gap-5">
          <span>
            © {new Date().getFullYear()} {studio.name}
          </span>
          {studio.privacy && <a href={studio.privacy}>Privacy</a>}
          {studio.terms && <a href={studio.terms}>Terms</a>}
          {studio.credit && (
            <a href={studio.credit}>
              Designed &amp; Developed by FlowFoundry AI
            </a>
          )}
          <a className="ml-auto flex items-center gap-2" href="#home">
            Back to Top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const icons = [
    PanelsTopLeft,
    NotebookPen,
    Layers,
    ClipboardList,
    CalendarDays,
    Headset,
  ];
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero>
          <div className="eyebrow">
            Interior Design Studio <span>·</span> {studio.city}
          </div>
          <h1>
            Beautiful Interiors.<em>Designed Around You.</em>
          </h1>
          <p>
            From contemporary apartments to luxurious villas, we transform your
            vision into thoughtfully designed spaces.
          </p>
          <div className="actions">
            <a className="btn" href="#consultation">
              Book a Free Consultation <ArrowUpRight size={19} />
            </a>
            <a className="btn outlineBtn" href="#portfolio">
              Explore Our Projects <ArrowRight size={18} />
            </a>
          </div>
        </Hero>
        <section id="about" className="wrap section">
          <div className="pair">
            <div className="collage">
              <Photo id={photos.about} />
              <Photo id={photos.detail} sizes="30vw" />
            </div>
            <div>
              <Reveal>
                <div className="eyebrow">About Us</div>
                <h2>
                  We Design Spaces That <em>Feel Like Home.</em>
                </h2>
              </Reveal>
              <p>
                At {studio.name} in {studio.city}, we start with how you spend
                your day. A kitchen for two people cooking together needs a
                different layout from one where the family gathers for
                breakfast.
              </p>
              <p>
                We work from your budget to decide where to invest, from
                hard-wearing kitchen hardware to the grain of a favourite wood.
              </p>
              <details>
                <summary className="textlink">
                  Know More About Us <Plus size={18} />
                </summary>
                <p>
                  Bring a plan, a photograph or just a list of things that
                  frustrate you about your current home. We use those details to
                  explore layouts, compare samples in natural light and choose
                  finishes you’ll enjoy looking after.
                </p>
              </details>
            </div>
          </div>
          {stats.some((s) => s.verified) && <Stats />}
        </section>
        <section id="services" className="white section">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Our Services</div>
              <h2>
                Everything Your Space <em>Needs</em>
              </h2>
            </Reveal>
            <div className="services grid md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <article key={s.name}>
                  <Photo id={s.image} />
                  <h3>{s.name}</h3>
                  <p>{s.benefit}</p>
                  <Chat
                    className="textlink"
                    request={{ kind: "service", name: s.name }}
                  >
                    Enquire Now <ArrowUpRight size={17} />
                  </Chat>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="portfolio" className="wrap section">
          <Reveal>
            <div className="eyebrow">Portfolio</div>
            <h2>
              Explore Our <em>Projects</em>
            </h2>
          </Reveal>
          <p>
            Explore design concepts illustrated with stock photography. Choose a
            room to enquire about a similar design.
          </p>
          <Gallery />
        </section>
        {comparison && (
          <section className="wrap section center">
            <h2>See the Transformation</h2>
            <Comparison {...comparison} />
            <Chat
              className="btn"
              request={{ kind: "service", name: "a room transformation" }}
            >
              Transform My Space <ArrowUpRight />
            </Chat>
          </section>
        )}
        <section className="dark section">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Why Choose Us</div>
              <h2>
                What matters in <em>your project</em>
              </h2>
            </Reveal>
            <div className="benefits grid sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map(([name, detail], i) => {
                const Icon = icons[i];
                return (
                  <article key={name}>
                    <Icon size={34} />
                    <h3>{name}</h3>
                    <p>{detail}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="wrap section center" id="process">
          <Reveal>
            <div className="eyebrow">Our Process</div>
            <h2>
              From First Meeting to <em>Handover</em>
            </h2>
          </Reveal>
          <Process />
          <a href="#consultation" className="btn">
            Start Your Project <ArrowUpRight size={18} />
          </a>
        </section>
        {!!verifiedReviews.length && (
          <section id="testimonials" className="section center white">
            <h2>Testimonials</h2>
            <Reviews />
            {studio.googleReviews && (
              <a className="textlink" href={studio.googleReviews}>
                Google Reviews <ArrowUpRight />
              </a>
            )}
          </section>
        )}
        <section id="consultation" className="sand section">
          <div className="wrap pair">
            <div>
              <Reveal>
                <div className="eyebrow">Free Consultation</div>
                <h2>
                  Let’s Design Your <em>Dream Space</em>
                </h2>
              </Reveal>
              <Photo id={photos.consultation} />
            </div>
            <Consultation />
          </div>
        </section>
        <section id="faq" className="wrap section pair">
          <Reveal>
            <div className="eyebrow">FAQs</div>
            <h2>
              Frequently Asked <em>Questions</em>
            </h2>
          </Reveal>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="white section" id="contact">
          <div className="wrap pair">
            <div>
              <div className="eyebrow">Contact Us</div>
              <h2>{studio.name}</h2>
              <ContactInfo />
              <Social />
              {studio.directions && (
                <a className="textlink" href={studio.directions}>
                  Get Directions <ArrowUpRight />
                </a>
              )}
            </div>
            {studio.map && (
              <iframe
                title={"Map of " + studio.city}
                src={studio.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            )}
          </div>
        </section>
        <section className="banner center">
          <Photo id={photos.banner} sizes="100vw" />
          <div>
            <h2>
              Your Dream Home Starts <em>With a Conversation.</em>
            </h2>
            <div className="actions">
              <a className="btn" href="#consultation">
                Book Free Consultation <ArrowUpRight size={18} />
              </a>
              <Chat className="btn outlineBtn">
                <FaWhatsapp size={20} />
                Chat on WhatsApp
              </Chat>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chat className="floating" label="Chat With Us">
        <FaWhatsapp />
        <span>Chat With Us</span>
      </Chat>
      <div className="bar">
        {studio.phone && (
          <a href={"tel:" + studio.phone}>
            <Phone size={17} />
            Call Now
          </a>
        )}
        <Chat>
          <FaWhatsapp size={19} />
          WhatsApp
        </Chat>
        <a href="#consultation">
          Free Consultation
          <ArrowUpRight size={17} />
        </a>
      </div>
    </>
  );
}
