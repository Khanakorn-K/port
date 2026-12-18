import { CV, Socials } from "../Homepage";
import { Portrait } from "../Homepage/components/HeroEffects";
export default function IndexAbout() {
  return (
    <main className="hero about">
      <Portrait />
      <div className="intro">
        <h1>
          Hi, I’m Khanakorn.<span>Call me Beer.</span>
        </h1>
        <p>
          I’m a backend and full-stack developer based in Thailand. I build
          event-driven microservices with Go, Fiber, Gin and RabbitMQ, and web
          apps with Next.js and TypeScript.
        </p>
        <p>
          I focus on Clean Architecture and concurrency in Go. I use PostgreSQL,
          MongoDB and Redis for data storage and caching, and Docker for
          deployment.
        </p>
        <div className="actions">
          <a className="pill" href="https://medium.com/@khanakorn01">
            My Medium blog ↗
          </a>
          <CV />
        </div>
      </div>
      <div className="heroBase">
        <Socials />
      </div>
    </main>
  );
}
