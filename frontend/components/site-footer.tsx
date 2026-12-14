import Link from 'next/link';
import { Logo } from './logo';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-ink-muted">
              SheEarn helps women turn creative and digital skills into income - through content work,
              affiliate sales and real brand collaborations.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-ink">For creators</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/opportunities" className="hover:text-primary">
                  Find opportunities
                </Link>
              </li>
              <li>
                <Link href="/learn" className="hover:text-primary">
                  Learn a skill
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-primary">
                  Create an account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-ink">For brands</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/register?role=brand" className="hover:text-primary">
                  Post a campaign
                </Link>
              </li>
              <li>
                <Link href="/#for-brands" className="hover:text-primary">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/#business-model" className="hover:text-primary">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-xs leading-relaxed text-ink-muted">
            SheEarn is a prototype built for a 2026 women&apos;s entrepreneurship hackathon. All brands,
            creators, testimonials, earnings and campaign figures shown are fictional demo data. No real
            payments are processed and no real money moves through this build.
          </p>
        </div>
      </div>
    </footer>
  );
}
