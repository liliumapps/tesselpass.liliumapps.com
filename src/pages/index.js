import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Layout from "../components/Layout"
import SiteHead from "../components/Head"
import { utm } from "../utm"
import PhoneScreen from "../components/PhoneScreen"
import Faq, { faqJsonLd } from "../components/Faq"
import { features, more, principles, faq } from "../data/content"

export default function Home() {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          googlePlay
          sourceRepo
          released
        }
      }
    }
  `)
  const { googlePlay, sourceRepo, released } = site.siteMetadata
  const getIt = (className, label, campaign) =>
    released ? (
      <a className={className} href={utm(googlePlay, campaign)}>
        {label}
      </a>
    ) : (
      <span className={`${className} soon`}>Coming soon to Google Play</span>
    )
  return (
    <Layout>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="pill">
              <span>Offline</span> No internet permission, ever
            </p>
            <h1>Your passwords, on your phone and nowhere else.</h1>
            <p className="hero-sub">
              Tessel Pass is a password manager for Android that works fully offline: logins, two-factor
              codes, cards, and notes in an encrypted vault only you can open.
            </p>
            <div className="hero-actions">
              {getIt("button light", "Get it on Google Play", "hero")}
              <a className="button ghost" href={sourceRepo} target="_blank" rel="noopener noreferrer">
                View on GitHub
              </a>
            </div>
            <p className="hero-note">Early access · Free &amp; open source (GPL-3.0) · Android 11+ · Works with KeePass</p>
          </div>
          <div className="hero-media">
            <PhoneScreen name="home" label="Tessel Pass's vault: favourites, folders, and search" eager />
          </div>
        </div>
      </section>

      <section id="features" className="section">
        <p className="eyebrow center">What you get</p>
        <h2 className="center">A password manager that never goes online</h2>
        <div className="bento">
          {features.map(({ screen, eyebrow, title, body }) => (
            <article key={screen} className="feature">
              <div className="feature-media">
                <PhoneScreen name={screen} label={title} />
              </div>
              <div className="feature-text">
                <p className="eyebrow">{eyebrow}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="more">
          {more.map(([title, body]) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section principles">
        <p className="eyebrow center">Principles</p>
        <h2 className="center">Your secrets belong to you, not to a server</h2>
        <div className="principle-grid">
          {principles.map(([title, body]) => (
            <div key={title} className="principle">
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <Faq items={faq} />

      <section className="cta">
        <h2>{released ? "Try Tessel Pass today" : "Tessel Pass is almost here"}</h2>
        <p>{released ? "Free on Google Play." : "Coming soon, free on Google Play."}</p>
        {getIt("button", "Get it on Google Play", "cta")}
      </section>
    </Layout>
  )
}

// Structured data so search results can show Tessel Pass as an app.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Tessel Pass",
  operatingSystem: "Android",
  applicationCategory: "SecurityApplication",
  description: "An offline password manager for Android. No internet access, no account, no tracking.",
  url: "https://tesselpass.liliumapps.com/",
  image: "https://tesselpass.liliumapps.com/icon-512.png",
  author: { "@type": "Organization", name: "Lilium Apps", url: "https://liliumapps.com" },
}

export const Head = ({ location }) => (
  <SiteHead pathname={location.pathname} jsonLd={[JSON_LD, faqJsonLd(faq)]} />
)
