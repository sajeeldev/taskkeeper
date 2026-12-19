import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

const description = "How Taskkeeper collects, uses and protects personal data.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
};

const mail = (to: string) => <a href={`mailto:${to}`}>{to}</a>;

export default function Privacy() {
  return (
    <LegalPage title={["Privacy", "policy"]} sub={description} updated="19 December 2026">
      <p>
        This policy explains what personal data Taskkeeper collects through {site.url.slice(8)}, by
        email and when you apply for a job with us, why we use it, who we share it with and the
        choices you have. Taskkeeper is a remote team based in {site.team.city}, {site.team.country}
        , working with businesses worldwide. For anything in this policy, email {mail(site.email)}.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Enquiries.</strong> When you use our contact form: your name, business email,
          company, phone number if you give it, country, the service you need, your budget range and
          your message.
        </li>
        <li>
          <strong>Job applications.</strong> When you apply on our{" "}
          <Link href="/careers">careers</Link> page: the role, your name, email, phone or WhatsApp
          number, city, LinkedIn profile if you give it, your CV and anything you write in your
          message.
        </li>
        <li>
          <strong>Calls and emails.</strong> When you book a free workflow review or email us: your
          name, email, the time you choose and what you tell us.
        </li>
        <li>
          <strong>Technical data.</strong> Our hosting provider records basic technical details,
          such as your IP address and browser, to keep the site running and secure. We don’t use
          analytics or advertising cookies.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>
          To reply to your enquiry, prepare a proposal and deliver the work you agree with us.
        </li>
        <li>
          To review your job application, contact you about it and, if we make an offer, start your
          employment.
        </li>
        <li>To keep our website and forms secure and to stop spam.</li>
        <li>To meet our legal and accounting obligations.</li>
      </ul>
      <p>
        We use your data because you asked us to (for example, by sending a form and ticking the
        consent box), because we need it to take steps towards a contract with you, or because we
        have a legitimate interest in running our business. We don’t sell your data or use it for
        advertising.
      </p>

      <h2>Who we share it with</h2>
      <p>We use a small number of trusted providers, who handle data only on our instructions:</p>
      <ul>
        <li>Vercel, which hosts this website and its forms</li>
        <li>Resend, which delivers form messages and applications to our inbox</li>
        <li>Spaceship (Spacemail), which hosts our domain and email</li>
        <li>Cal.com, which handles call bookings under its own privacy policy</li>
        <li>Cloudflare Turnstile, if we turn it on to block spam on our forms</li>
      </ul>
      <p>
        We may also share data where the law requires it. Some of these providers store data outside
        your country, including in the United States, and our team works from Pakistan. We only use
        providers that protect personal data with recognised safeguards.
      </p>

      <h2>Data we handle for our clients</h2>
      <p>
        When we support a client’s business, for example by answering their customers or managing
        their records, we handle that data on the client’s behalf and only as they instruct. The
        client’s own privacy policy covers that data, and we keep it confidential and secure.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>
          Enquiries: up to 2 years after our last contact, unless you become a client. Client
          records are kept for as long as the law requires for accounts and contracts.
        </li>
        <li>
          Job applications and CVs: up to 12 months after the role is filled, so we can contact you
          about similar roles, then deleted. If you’d like us to delete your application sooner,
          email {mail(site.careersEmail)}.
        </li>
        <li>Technical logs: for the short time our hosting provider keeps them.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask us for a copy of your data, to correct it, to delete it, or to stop using it.
        Where we rely on your consent, you can withdraw it at any time. Email {mail(site.email)}, or{" "}
        {mail(site.careersEmail)} for job applications, and we’ll reply within one month. If you’re
        unhappy with how we handle your data, you can also complain to the data protection authority
        where you live; in the UK that is the Information Commissioner’s Office (ICO).
      </p>

      <h2>Keeping your data safe</h2>
      <p>
        Our site and forms use encrypted connections (HTTPS), only our team can access enquiries and
        applications, and we check every CV file before it reaches our inbox.
      </p>

      <h2>Children</h2>
      <p>
        Our services and jobs are for adults. We don’t knowingly collect data from anyone under 18.
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change how we use your data, we’ll update this page and the date at the top.</p>
    </LegalPage>
  );
}
