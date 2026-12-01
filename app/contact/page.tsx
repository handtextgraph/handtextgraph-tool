import { defaultSocialImage } from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";
import { siteAuthor } from "@/lib/author";

export const metadata = {
  title: "Contact Us | HandTextGraph",
  description:
    "Contact HandTextGraph for technical issues, feature suggestions, business inquiries, collaboration requests, and general feedback.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | HandTextGraph",
    description:
      "Contact HandTextGraph for technical issues, feature suggestions, business inquiries, collaboration requests, and general feedback.",
    url: "/contact",
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | HandTextGraph",
    description:
      "Contact HandTextGraph for technical issues, feature suggestions, business inquiries, collaboration requests, and general feedback.",
    images: [defaultSocialImage.url],
  },
};

const contactTopics = [
  "Technical issues or bugs",
  "Questions about how the tool works",
  "Suggestions for new features",
  "Business or collaboration inquiries",
  "General feedback",
];

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? siteAuthor.email;
const formAction = `https://formsubmit.co/ajax/${contactEmail}`;

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Contact Us</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">We are here to help</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: December 2, 2026.</p>
      <p className="mt-6 text-lg leading-8 text-slate-600">
        Contact HandTextGraph with questions, suggestions, or technical issues. Your feedback helps improve the
        converter, the paper generators, and the guides.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">What you can contact us about</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {contactTopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">What we cannot do</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The converter runs in your browser and your text is not stored anywhere, so we cannot recover text you
          typed and lost by closing a page. There are no user accounts on this site, so there is no account or
          password help to offer. And because the tools only format text you supply, we cannot write your
          homework, assignments, or documents for you.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Response time</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We aim to respond within 24–48 hours, although replies can take longer depending on message volume.
          Messages that describe the problem clearly — which tool you were using, what you expected, and what
          happened instead — get the fastest useful reply.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Our approach</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We take every message seriously and try to improve the site based on user feedback. Your input helps us
          make HandTextGraph better for everyone.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">Thank you for reaching out to us.</p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Send us a message</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Use the form below and your message will be sent to the HandTextGraph support inbox.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          You can also email us directly at{" "}
          <a className="font-semibold text-slate-950 underline" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          . Please do not send passwords, payment information, or private documents through the form or by email.
        </p>

        <div className="mt-8">
          <ContactForm action={formAction} supportEmail={contactEmail} topics={contactTopics} />
        </div>
      </section>
    </main>
  );
}
