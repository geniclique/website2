import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Geni Clique collects, uses, stores, and protects personal information, in line with the Australian Privacy Act 1988 and the Australian Privacy Principles.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="5 July 2026"
      intro="Geni Clique (“we”, “us”, “our”) is committed to protecting your privacy and handling your personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). This policy explains what we collect, why, and the choices you have."
    >
      <h2>1. The information we collect</h2>
      <p>We collect personal information that is reasonably necessary for our functions and activities, including:</p>
      <ul>
        <li>
          <strong>Contact details</strong> — name, business name, email address, phone number, and role, when you
          enquire, book a call, or engage our services.
        </li>
        <li>
          <strong>Project information</strong> — details about your business, systems, and processes that you share so
          we can scope and deliver work.
        </li>
        <li>
          <strong>Technical data</strong> — IP address, browser type, device information, and pages visited, collected
          automatically through cookies and analytics.
        </li>
        <li>
          <strong>Communications</strong> — records of correspondence, meeting notes, and support requests.
        </li>
      </ul>
      <p>
        We only collect sensitive information (as defined in the Privacy Act) with your consent and where it is
        necessary for a specific purpose.
      </p>

      <h2>2. How we use your information</h2>
      <p>We use personal information to:</p>
      <ul>
        <li>respond to enquiries and provide quotes;</li>
        <li>deliver, support, and improve our services;</li>
        <li>manage our relationship with you, including billing and administration;</li>
        <li>send service updates and, where you have opted in, marketing communications; and</li>
        <li>meet our legal and regulatory obligations.</li>
      </ul>
      <p>You can opt out of marketing communications at any time using the unsubscribe link or by contacting us.</p>

      <h2>3. Disclosure of your information</h2>
      <p>
        We do not sell your personal information. We may disclose it to trusted third parties who help us operate,
        such as cloud hosting, analytics, email, and payment providers, and to professional advisers. Where required,
        we disclose information to comply with the law or to protect our rights.
      </p>

      <h2>4. Overseas recipients</h2>
      <p>
        Some of our service providers store or process data outside Australia (for example, in the United States or
        the European Union). Where we disclose information overseas, we take reasonable steps to ensure recipients
        handle it consistently with the APPs.
      </p>

      <h2>5. AI systems and your data</h2>
      <p>
        When we build systems for clients, your business data stays in accounts and infrastructure you own. We follow
        least-access principles, document every data flow, and do not use your data to train third-party models
        without your explicit written agreement.
      </p>

      <h2>6. Storage and security</h2>
      <p>
        We take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised
        access, using measures such as access controls, encryption in transit, and reputable infrastructure
        providers. No system is perfectly secure, and we cannot guarantee absolute security.
      </p>

      <h2>7. Cookies and analytics</h2>
      <p>
        Our website uses cookies and privacy-respecting analytics to understand how it is used and to improve it. You
        can control cookies through your browser settings; disabling them may affect some functionality.
      </p>

      <h2>8. Accessing and correcting your information</h2>
      <p>
        You may request access to the personal information we hold about you and ask us to correct it if it is
        inaccurate, out of date, or incomplete. Contact us using the details below and we will respond within a
        reasonable period.
      </p>

      <h2>9. Complaints</h2>
      <p>
        If you believe we have breached the Australian Privacy Principles, please contact us first so we can address
        it. If you are not satisfied with our response, you may contact the Office of the Australian Information
        Commissioner (OAIC) at{" "}
        <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">
          oaic.gov.au
        </a>
        .
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The current version, with its “last updated” date, will always be
        available on this page.
      </p>

      <h2>11. Contact us</h2>
      <p>
        Questions about privacy or this policy? Email{" "}
        <a href="mailto:hello@geniclique.com">hello@geniclique.com</a>.
      </p>
    </LegalLayout>
  );
}
