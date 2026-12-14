import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6">
      <div className="max-w-md text-center">
        <Logo className="justify-center" />
        <h1 className="mt-8 font-display text-3xl font-semibold">We could not find that page</h1>
        <p className="mt-2 text-ink-soft">
          The link may be old, or the opportunity may have closed. Everything open is on the
          opportunities page.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/opportunities">Browse opportunities</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
