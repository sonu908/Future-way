import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import logo from '../assets/logo.png';

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand-cream px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sand p-2 ring-1 ring-sand-dark/60">
        <img src={logo} alt="myfutureway logo" className="h-full w-full object-contain" />
      </div>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-bronze-dark">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-base text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get
        you back on track.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-bronze-dark px-6 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-forest-deep"
      >
        <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
