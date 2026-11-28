import React from "react"
import Layout from "../components/Layout"
import SiteHead from "../components/Head"

// Keep this in step with what the app does. Update UPDATED whenever it changes,
// and before shipping anything that collects or shares data, or needs the network.
const UPDATED = "28 November 2026"

export default function Privacy() {
  return (
    <Layout>
      <article className="section prose">
        <h1>Tessel Pass privacy policy</h1>
        <p className="muted">Last updated {UPDATED}</p>

        <p>
          Tessel Pass and Tessel Pass Pro are Android apps made by Lilium Apps. Tessel Pass is a
          password manager built so that your passwords and other secrets never leave your device
          unless you move them yourself. Tessel Pass Pro is an optional, separate offline unlocker
          app that requests zero permissions. This policy explains what both apps do with your
          information.
        </p>

        <h2>The short version</h2>
        <ul>
          <li>We don't collect, store, or sell any personal data.</li>
          <li>Neither Tessel Pass nor Tessel Pass Pro has internet permission, so neither app can send anything over the network.</li>
          <li>There is no account, no analytics, no advertising, and no crash reporting.</li>
          <li>Your vault is encrypted with your master password, and nobody else can open it, including us.</li>
        </ul>

        <h2>Your vault</h2>
        <p>
          Everything you save in Tessel Pass is kept in a vault on your device: a KeePass (KDBX)
          database encrypted with AES-256, with a key derived from your master password using
          Argon2id. The app decrypts it only on your device and only while it is unlocked. We never
          see your master password or your vault, so we can't recover them for you if you forget the
          password.
        </p>
        <p>
          You choose where each vault lives: in the app's private storage, or in a folder you pick.
          When you export a vault, the exported file is encrypted before it is written, and it goes
          only where you save it.
        </p>

        <h2>Backup</h2>
        <p>
          If Android backup is turned on for your device, Android may back up your vault files to
          your Google account, and copy them to a new phone when you set one up. Only the vault files
          are included, each still encrypted with its master password, and only when your device's
          backup is end-to-end encrypted. Fingerprint unlock and the failed-attempt counter stay on
          the device. That backup is handled by Google under your device's backup settings, not by
          us.
        </p>

        <h2>Data kept on your device</h2>
        <p>
          The app keeps your settings, the list of your vaults, and a count of failed unlock
          attempts in its private storage. They are removed when you uninstall the app or clear its
          data.
        </p>

        <h2>Permissions</h2>
        <ul>
          <li>
            <strong>Biometrics</strong>: to unlock with your fingerprint or face, if you turn it on.
            The key for this is kept in your phone's secure hardware and stops working if your
            biometrics change.
          </li>
          <li>
            <strong>Camera</strong>: to scan a card, document, or router sticker when you ask. Text is
            read on your device, and the camera frames are never stored or sent anywhere.
          </li>
          <li>
            <strong>NFC and USB</strong>: to talk to a YubiKey held to your phone or plugged in over
            USB for hardware-backed vault unlock.
          </li>
          <li>
            <strong>Autofill and sign-in</strong>: if you choose Tessel Pass as your autofill service
            or password provider, Android asks it to fill in and save sign-ins in other apps and
            sites. It fills only while your vault is unlocked.
          </li>
        </ul>
        <p>
          Tessel Pass Pro requests no permissions at all. Tessel Pass checks locally on your device
          whether Tessel Pass Pro is installed to unlock Pro features offline.
        </p>

        <h2>Children</h2>
        <p>Tessel Pass isn't directed at children and doesn't knowingly collect data from anyone.</p>

        <h2>Changes</h2>
        <p>
          If we add features that change how data is handled, we'll update this policy before those
          features ship and change the date above.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about privacy? Email{" "}
          <a href="mailto:liliumappshq@gmail.com">liliumappshq@gmail.com</a>.
        </p>
      </article>
    </Layout>
  )
}

export const Head = ({ location }) => (
  <SiteHead
    title="Privacy policy"
    description="Tessel Pass collects no data and has no internet access. Your vault is encrypted on your device, and only you can open it."
    pathname={location.pathname}
  />
)
