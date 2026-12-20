import { Link } from "react-router"

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <title>Page not found | My portfolio</title>

      <p className="font-heading text-8xl leading-none text-tangerine rotate-3">
        404
      </p>

      <h1 className="text-4xl uppercase mt-4">Oops, this page doesn't exist</h1>

      <p className="mt-4 max-w-sm">
        Maybe the link is wrong, or the page has moved. Let's get you back on
        track.
      </p>

      <Link
        to="/"
        className="mt-8 bg-bali-pool text-cream px-6 py-3 rounded-full hover:bg-chocolate transition"
      >
        Back to the home page
      </Link>
    </section>
  )
}
