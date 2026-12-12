import Link from 'next/link'
import Icon from './components/Icon'

export default function Home() {
  return (
    <div className="landing">
      <div className="landing-brand">
        <Icon src="icon.png" alt="Dopamax Icon" width={80} height={80} />
        <h1 className="landing-title">Dopamax</h1>
      </div>

      <p className="landing-tagline">
        Welcome to Dopamax &mdash; the productivity app that turns tasks into dopamine hits.
      </p>

      <div className="landing-actions">
        <Link href="/support" className="btn btn-primary">
          Support
        </Link>
        <Link href="/privacy" className="btn btn-secondary">
          Privacy Policy
        </Link>
      </div>

      <section className="landing-about">
        <h2>About Dopamax</h2>
        <p>
          Dopamax is a productivity app that turns task completion into a
          dopamine-boosting experience. It&apos;s designed to make productivity
          addictive by gamifying the process of completing tasks.
        </p>
      </section>
    </div>
  )
}
