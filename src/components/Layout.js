import React from "react"
import { Link, useStaticQuery, graphql } from "gatsby"
import { utm } from "../utm"

export default function Layout({ children }) {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          email
          studio
          developerPage
          googlePlay
          sourceRepo
          released
        }
      }
    }
  `)
  const { email, studio, developerPage, googlePlay, sourceRepo, released } = site.siteMetadata
  return (
    <>
      <header className="nav">
        <div className="nav-pill">
          <Link to="/" className="nav-logo" aria-label="Tessel Pass home">
            <img src="/icon-192.png" alt="" width="30" height="30" />
            <span>Tessel Pass</span>
          </Link>
          <nav>
            <a href="/#features">Features</a>
            <a href="/#faq">FAQ</a>
            <Link to="/privacy/">Privacy</Link>
            <a href={sourceRepo} target="_blank" rel="noopener noreferrer">GitHub</a>
            {released ? (
              <a className="nav-cta" href={utm(googlePlay, "header")}>
                Get the app
              </a>
            ) : (
              <span className="nav-cta soon">Coming soon</span>
            )}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <a className="made-by" href={utm(studio, "footer")}>
          <img src="/lilium-mark.svg" alt="" width="22" height="22" />
          <span>Made by Lilium Apps</span>
        </a>
        <span>
          <a href={`mailto:${email}`}>{email}</a> · <a href={sourceRepo} target="_blank" rel="noopener noreferrer">GitHub (GPL-3.0)</a> ·{" "}
          <a href={utm(developerPage, "more_apps")}>More apps</a> · <Link to="/privacy/">Privacy</Link>
        </span>
      </footer>
    </>
  )
}
