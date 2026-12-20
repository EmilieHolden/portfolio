import { Link } from "react-router"
import { projects } from "../data/projects"

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Vue",
  "Tailwind CSS",
  "Git",
  "Figma",
]

function ProfileImage() {
  return (
    <div className="mb-16 flex flex-col-reverse items-center gap-10 md:flex-row md:justify-between">
      <div className="group relative h-80 w-72 shrink-0">
        <div
          aria-hidden="true"
          className="absolute left-4 top-4 h-full w-full bg-light-lavender
                 rounded-[58%_42%_55%_45%/48%_55%_45%_52%]"
        />
        <img
          src="/images/emilie.jpeg"
          alt="Emilie"
          className="relative h-full w-full object-cover
                 rounded-[42%_58%_45%_55%/55%_45%_55%_45%]
                 transition-all duration-500
                 motion-safe:group-hover:-rotate-3
                 motion-safe:group-hover:rounded-[55%_45%_58%_42%/45%_55%_45%_55%]"
        />
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <title>My portfolio</title>

      <section className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-16">
        <div>
          <h1 className="text-7xl uppercase leading-none">Hi, I'm Emilie</h1>
          <p className="mt-6 max-w-md text-lg">
            A frontend developer with passion for playful and accessible design.
          </p>
        </div>
        <ProfileImage />
      </section>

      <section
        aria-labelledby="about-title"
        className="mb-12 grid gap-10 md:grid-cols-2 md:gap-16"
      >
        <div>
          <h2 id="about-title" className="mb-6 text-4xl">
            About me
          </h2>
          <p className="max-w-prose text-lg">
            I'm a frontend developer who loves turning ideas into calm, friendly
            interfaces while playing around with different color palettes. I'm
            always curious to learn something new, and right now I'm developing
            my skills in Vue, TypeScript and Nuxt.
          </p>
        </div>

        <div className="rounded-2xl p-2">
          <h3 className="mb-4 text-2xl">Tech skills</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-mint px-4 py-1 font-semibold"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-4xl mb-8 font-bold">Projects</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/projects/${p.slug}`}
                className="block rounded-2xl bg-light-tangerine p-4 motion-safe:hover:-rotate-1 transition"
              >
                <img
                  src={p.image}
                  alt=""
                  className="aspect-[3/4] rounded-lg h-full w-full object-cover object-top"
                />
                <h3 className="text-2xl mt-4 font-semibold">{p.title}</h3>
                <p className="font-semibold">{p.undertitle}</p>
                <p>{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
