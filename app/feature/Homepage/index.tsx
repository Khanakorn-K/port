import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaMediumM } from "react-icons/fa";
import { DinoGame, Sound } from "./components/HeroEffects";

const projects = [
  {
    title: "Moodly",
    stack: "Next.js · TypeScript · Prisma · PostgreSQL · NextAuth",
    description:
      "I built a journal where people can log daily moods, record emotional triggers and explore trends in interactive charts.",
    url: "https://moodlyjournal.com",
  },
  {
    title: "Moodly API",
    stack: "Go · Gin · GORM · PostgreSQL · Docker",
    description:
      "The API stores mood entries and triggers, and uses JWT middleware to authenticate requests. I automated builds and deployments with GitHub Actions.",
  },
  {
    title: "Booking & Notification Microservices",
    stack: "Go · Fiber · RabbitMQ · PostgreSQL",
    description:
      "Booking and notification services exchange events through RabbitMQ. Go worker pools use buffered channels to process jobs concurrently.",
  },
];

const jobs = [
  {
    date: "May 2025 – Jun 2026",
    title: "Megazy",
    description:
      "As an iOS developer, I built interfaces for Resgo and Jertam using MVVM. I added a data transformation layer so changes to the backend API would have less impact on the UI.",
    photos: [],
  },
  {
    date: "Nov 2024 – Feb 2025",
    title: "SSL Logistics",
    description:
      "As a full-stack intern, I worked with logistics teams to improve B2B web applications. I fixed bugs, improved performance and used customer feedback to guide new features.",
    photos: ["medium1", "medium2", "medium3", "medium4"],
  },
  {
    date: "19 Mar 2024",
    title: "Project exhibition",
    description:
      "I won first place in the Faculty of Science project proposal competition at Rajamangala University of Technology Krungthep.",
    photos: ["Exhibition1", "Exhibition2"],
  },
];

export function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href="https://github.com/khanakorn-k">
        <FaGithub />
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/khana-korn-924359354/"
      >
        <FaLinkedinIn />
      </a>
      <a aria-label="Medium" href="https://medium.com/@khanakorn01">
        <FaMediumM />
      </a>
    </div>
  );
}

export function CV() {
  return (
    <a download="Khanakorn-Kositkhongchana-CV.pdf" href="/CV/CV.pdf">
      Download CV <ArrowUpRight size={20} />
    </a>
  );
}

export default function IndexHomepage() {
  return (
    <main>
      <section className="hero" id="home">
        <DinoGame />
        <div className="intro">
          <p className="role">BACKEND &amp; FULL-STACK DEVELOPER</p>
          <h1>
            Khanakorn <span>Kositkhongchana</span>
          </h1>
          <div className="actions">
            <a className="pill" href="#Projects">
              View work <ArrowDown size={20} />
            </a>
            <CV />
          </div>
        </div>
        <div className="heroBase">
          <Socials />
          <a className="explore" href="#Projects">
            Scroll to explore
          </a>
          <Sound />
        </div>
      </section>
      <section id="Projects" className="panel">
        <h2>Featured projects</h2>
        {projects.map(({ title, stack, description, url }) => (
          <article className="project" key={title}>
            <h3>
              {url ? (
                <a href={url}>
                  {title} <ArrowUpRight aria-hidden />
                </a>
              ) : (
                title
              )}
            </h3>
            <div>
              <p>{description}</p>
              <p className="stack">{stack}</p>
            </div>
          </article>
        ))}
      </section>
      <section id="Experience" className="panel">
        <h2>Experience</h2>
        {jobs.map(({ date, title, description, photos }, i) => (
          <details key={title} open={i === 0}>
            <summary>
              <span>{date}</span>
              {title}
              <Plus aria-hidden />
            </summary>
            <div className="story">
              <p>{description}</p>
              {photos.length > 0 && (
                <div className="photos">
                  {photos.map((photo, index) => (
                    <a key={photo} href={"/timeline/" + photo + ".jpg"}>
                      <Image
                        width={640}
                        height={430}
                        src={"/timeline/" + photo + ".jpg"}
                        alt={title + " photo " + (index + 1)}
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </details>
        ))}
      </section>
      <footer>
        <Socials />
        <a href="#home">
          Back to top <ArrowUp size={18} />
        </a>
      </footer>
    </main>
  );
}
