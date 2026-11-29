import { Link } from "react-router"

export function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="text-5xl font-semibold text-site-muted">404</p>
      <p className="mt-4">העמוד לא נמצא.</p>
      <Link to="/" className="mt-4 inline-block text-site-accent hover:underline">
        לעמוד הבית
      </Link>
    </div>
  )
}
