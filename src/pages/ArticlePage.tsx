import { Link, useParams } from "react-router"
import { projects } from "../data/projects"
import NotFound from "./NotFound"
import { useState } from "react"
import { Share2, ArrowLeft } from "lucide-react"

function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")

  async function handleShare() {
    const url = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      setStatus("copied")
    } catch {
      setStatus("error")
    }

    setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-sm font-semibold shadow-md transition hover:bg-mint"
    >
      <Share2 aria-hidden="true" size={18} strokeWidth={2} />
      <span aria-live="polite">
        {status === "copied"
          ? "Link copied!"
          : status === "error"
          ? "Couldn't copy link"
          : "Share"}
      </span>
      <span className="sr-only">{title}</span>
    </button>
  )
}

export default function ArticlePage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <NotFound />

  const sections = [
    { heading: "About this project", text: project.description },
  ]

  return (
    <article className="mx-auto w-fit">
      <title>{`${project.title} | My portfolio`}</title>

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-bali-pool hover:text-tomato"
      >
        <ArrowLeft aria-hidden="true" size={18} />
        Back
      </Link>

      <div className="mt-6 rounded-3xl p-6 bg-light-tangerine md:p-12">
        <div className="md:flex flex-row justify-between mb-4">
          <h1 className="text-4xl md:text-6xl uppercase">{project.title}</h1>
          <ShareButton title={project.title} />
        </div>
        <div className="flex flex-col md:flex-row gap-8 mb-4">
          <figure className="self-center md:self-start">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="max-h-[420px] w-auto rounded-xl shadow-xl"
            />
            <figcaption className="mt-3 max-w-xs text-sm">
              {project.caption}
            </figcaption>
          </figure>

          <div>
            {sections.map((s) => (
              <section key={s.heading} className="mt-10 first:mt-0">
                <h2 className="mb-2 text-3xl">{s.heading}</h2>
                <p className="max-w-prose">{s.text}</p>
              </section>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full bg-mint px-3 py-1 text-sm">
                {t}
              </li>
            ))}
          </ul>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full w-fit bg-light-lavender px-5 py-2 font-semibold"
            >
              See live
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
          {project.readmeUrl && (
            <a
              href={project.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              GitHub README
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
