import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Terms & Conditions",
  description:
    "The terms governing your use of the Geni Clique website and services — under Australian law and the Australian Consumer Law.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="5 July 2026"
      intro="These terms govern your use of the Geni Clique website and any services we provide. By using our site or engaging us, you agree to them. They are governed by the laws of Australia and do not exclude rights you have under the Australian Consumer Law."
    >
      <h2>1. About these terms</h2>
      <p>
        “We”, “us”, and “our” means Geni Clique. “You” means the person or business using our website or engaging our
        services. Specific engagements are also governed by a separate written proposal or statement of work, which
        prevails over these terms where they conflict.
      </p>

      <h2>2. Our services</h2>
      <p>
        We design, build, and maintain AI systems, automation, and software. The scope, deliverables, timeline, and
        fees for each engagement are set out in a proposal or statement of work agreed with you before we begin.
      </p>

      <h2>3. Quotes, fees, and payment</h2>
      <ul>
        <li>Quotes are valid for 30 days unless stated otherwise.</li>
        <li>
          Once scope is agreed, we issue a fixed or milestone-based quotation. Changes to scope may change the fee, and
          we will seek your approval before proceeding with variations.
        </li>
        <li>Invoices are payable within the period stated on the invoice. Overdue amounts may incur reasonable costs.</li>
        <li>Fees are exclusive of GST unless stated; GST is added where applicable.</li>
      </ul>

      <h2>4. Your responsibilities</h2>
      <p>
        You agree to provide timely access to the information, accounts, and people we reasonably need, and to ensure
        you have the right to give us access to any systems or data involved. Delays in access may affect timelines.
      </p>

      <h2>5. Intellectual property and ownership</h2>
      <p>
        On full payment, you own the custom deliverables we create for you — code, configurations, and documentation —
        as set out in your statement of work. We retain ownership of our pre-existing tools, libraries, and know-how,
        and grant you a licence to use them as part of your deliverables. Third-party components remain subject to
        their own licences.
      </p>

      <h2>6. Confidentiality</h2>
      <p>
        Each party will keep the other&rsquo;s confidential information secure and use it only for the engagement. This
        obligation continues after the engagement ends.
      </p>

      <h2>7. Warranties and consumer rights</h2>
      <p>
        We provide our services with due care and skill. Nothing in these terms excludes, restricts, or modifies any
        consumer guarantee, right, or remedy you have under the Australian Consumer Law that cannot lawfully be
        excluded. Where we are permitted to limit our liability, we limit it to re-supplying the services or paying the
        cost of having them re-supplied.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for indirect or consequential loss, loss of profits, or loss
        of data, and our total liability arising from an engagement is limited to the fees paid for that engagement in
        the 12 months before the claim.
      </p>

      <h2>9. Third-party services and AI outputs</h2>
      <p>
        Our systems may rely on third-party platforms and AI models whose availability and behaviour we do not
        control. AI-generated outputs can contain errors; we build guardrails and human review where appropriate, but
        you remain responsible for how outputs are used in your business.
      </p>

      <h2>10. Termination</h2>
      <p>
        Either party may end an engagement as set out in the statement of work. On termination, you agree to pay for
        work performed up to that date. Clauses that by their nature should survive termination (including IP,
        confidentiality, and liability) continue to apply.
      </p>

      <h2>11. Website use</h2>
      <p>
        The content on this website is provided for general information. You may not misuse the site, attempt to
        disrupt it, or use it in breach of any law. We may update or remove content at any time.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of Australia and the state or territory in which we are based [confirm
        state]. You submit to the non-exclusive jurisdiction of the courts of that state.
      </p>

      <h2>13. Contact us</h2>
      <p>
        Questions about these terms? Email <a href="mailto:hello@geniclique.com">hello@geniclique.com</a>.
      </p>
    </LegalLayout>
  );
}
