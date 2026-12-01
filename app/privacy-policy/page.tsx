import Link from "next/link";
import { siteAuthor } from "@/lib/author";
import { defaultSocialImage } from "@/lib/seo";

export const metadata = {
  title: "Privacy Policy | HandTextGraph",
  description:
    "Read how HandTextGraph handles browser-based text processing, analytics, contact messages, data retention, and privacy choices.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | HandTextGraph",
    description:
      "Read how HandTextGraph handles browser-based text processing, analytics, contact messages, data retention, and privacy choices.",
    url: "/privacy-policy",
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | HandTextGraph",
    description:
      "Read how HandTextGraph handles browser-based text processing, analytics, contact messages, data retention, and privacy choices.",
    images: [defaultSocialImage.url],
  },
};

const collectedInfo = [
  "Browser type, device type, operating system, and approximate technical environment",
  "Pages visited, referring pages, time on page, and general usage behaviour",
  "Basic interaction data that helps us understand which features are useful",
  "Messages, names, and email addresses only when you voluntarily contact us",
];

const uses = [
  "Operate, maintain, and improve the website and handwriting converter",
  "Understand aggregate traffic, performance, and user experience patterns",
  "Respond to contact form submissions, support requests, and feedback",
  "Prevent abuse, troubleshoot errors, and protect the reliability of the service",
  "Measure aggregate website usage through Google Analytics",
];

const userChoices = [
  "Accept or decline analytics cookies using the cookie banner on the site",
  "Disable or delete cookies through your browser settings",
  "Avoid entering sensitive personal information into the converter",
  "Contact us to request access, correction, or deletion of information you voluntarily provided",
  "Use browser privacy settings or consent tools where available to limit third-party tracking",
  "Contact us with a privacy question or a request concerning information you submitted",
];

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Privacy Policy</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Privacy Policy</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: December 2, 2026.</p>
      <p className="mt-6 text-lg leading-8 text-slate-600">
        This Privacy Policy explains how HandTextGraph handles information when you use our tools, contact us,
        or create handwritten-style pages and printable activities in your browser.
      </p>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        HandTextGraph is an independently operated website. It is a free text-to-handwriting converter and a
        collection of handwriting, printable paper, worksheet, puzzle, and creative tools. There are no user
        accounts on this site.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Browser-based text processing</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph is designed so the text you enter into the converter is processed in your browser for
          the purpose of generating handwritten-style output. The application code does not send that
          handwriting text to a HandTextGraph application server or save it to a HandTextGraph account. This
          statement applies to the converter text itself; analytics, hosting, contact-form, and security
          providers may still receive technical or usage data when the website loads or is used.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We may receive normal technical request information from your browser when pages load, such as
          IP-related network data, browser type, device information, and timestamps. This is common for
          websites and hosting services and is used for security, reliability, analytics, and troubleshooting.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We do not ask you to enter sensitive personal information into the converter, and you should avoid
          pasting private, confidential, financial, medical, or highly sensitive text into any online tool.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Information the converter does not ask for</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph has no user account or payment system. The converter does not ask for your name, email
          address, payment details, or an uploaded identity document. Text entered in the converter is used in
          your browser to create the preview and export, and it is lost when you close the page unless you
          download or print it first.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Information we may collect</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We may collect limited information directly or through trusted service providers, including:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {collectedInfo.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">How we use information</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">We use information for the following purposes:</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {uses.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Cookies and similar technologies</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph and third-party services may use cookies, local storage, pixels, tags, or similar
          technologies. These technologies can help remember basic preferences, measure traffic, improve
          performance, understand feature usage, or support analytics.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          When you first visit the site, a cookie banner asks whether you accept analytics cookies. Your choice
          is stored in your browser, and you can change it later from the cookie settings link in the footer.
          Analytics is only loaded after you accept; if you decline, or if you have not made a choice yet,
          analytics does not run.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          You can control cookies through your browser settings. Disabling cookies may affect some website
          features or third-party services, but the core page content should remain accessible.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Analytics</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph uses Google Analytics to understand aggregate website traffic and usage patterns, such
          as pages visited, approximate location, device and browser information, and interaction events.
          Google may process identifiers and technical information according to its own policies.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Analytics information is separate from the text entered into the handwriting converter. HandTextGraph
          does not intentionally send converter text to Google Analytics.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          You can read how Google handles information from sites that use its services in{" "}
          <a
            className="font-semibold text-slate-950 underline"
            href="https://policies.google.com/privacy/partners"
            rel="noopener noreferrer"
            target="_blank"
          >
            Google&apos;s privacy information
          </a>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Contact forms and voluntary messages</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          If you contact us through the contact form or by email, we may receive your name, email address,
          selected topic, message content, and any other information you choose to send. We use this
          information to respond to your message, investigate issues, and improve the service.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The contact form is delivered through FormSubmit. The information you submit is sent to that provider
          and the HandTextGraph support inbox; it is not processed by the browser-only handwriting renderer.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Please do not send passwords, payment information, private documents, or other sensitive data through
          the contact form.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Data retention</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We keep voluntarily submitted messages only as long as reasonably needed to respond, provide support,
          maintain records, or protect the site from abuse. Analytics data may be retained by Google according
          to the analytics settings and Google&apos;s policies.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          If you want us to delete a message or support request you sent, contact us and we will review the
          request unless retention is needed for security, legal, or operational reasons.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Your choices and rights</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Depending on your location, you may have rights to access, correct, delete, restrict, or object to
          certain processing of personal information. Practical privacy choices include:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {userChoices.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Data security</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We use reasonable technical and organizational measures to protect the website and information we
          handle. However, no website, hosting provider, analytics service, or internet transmission can be
          guaranteed to be completely secure.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Children&apos;s privacy</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph is intended for general audiences. We do not knowingly collect personal information
          from children under 13 (or under 16 in applicable regions). The tools can be used by children with a
          parent, guardian, or teacher, but children should not submit personal information through the contact
          form or by email. If you believe a child has provided personal information to us, contact us so we
          can review and remove it where appropriate.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Third-party links</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Our website may link to third-party websites, tools, research pages, or resources. We are not
          responsible for the privacy practices, content, or security of external websites. Review their
          policies before sharing information with them.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Changes to this policy</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We may update this Privacy Policy from time to time to reflect changes in the website, legal
          requirements, analytics, or business practices. The updated date at the top of this page shows when
          the policy was last revised. Continued use of the website after a change means you accept the
          updated policy, so please check back here occasionally.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Contact</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          For privacy questions or requests, email{" "}
          <a className="font-semibold text-slate-950 underline" href={`mailto:${siteAuthor.email}`}>
            {siteAuthor.email}
          </a>{" "}
          or use the{" "}
          <Link className="font-semibold text-slate-950 underline" href="/contact">
            Contact page
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
