import { createFileRoute } from "@tanstack/react-router";
import { Trash2, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/data-deletion-policy")({
  head: () => ({
    meta: [
      { title: "Data Deletion Policy | Bookfleet" },
      {
        name: "description",
        content:
          "Learn how to request deletion of your Bookfleet account and personal information, and how such requests are handled by Zipto Hyperlogistics Private Limited.",
      },
      { property: "og:title", content: "Data Deletion Policy | Bookfleet" },
    ],
  }),
  component: DataDeletionPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction",
    body: [
      "This Data Deletion Policy explains how customers can request deletion of their accounts and personal information from Bookfleet, and how such requests are handled.",
      "Bookfleet is the brand operated by ZIPTO HYPERLOGISTICS PRIVATE LIMITED (\"Bookfleet\", \"we\", \"us\" or \"our\").",
      "This Policy applies to customers using the Bookfleet website, Customer App and related services.",
      "This Policy should be read together with the Bookfleet Customer Privacy Policy and Customer Terms & Conditions.",
    ],
  },
  {
    id: 2,
    title: "How to Request Data Deletion",
    body: ["Customers may request account and personal-data deletion through either of the following channels:"],
    subsections: [
      {
        title: "2.1 Through the Customer App",
        body: ["Customers may use the dedicated account-deletion option available in the Customer App, where the functionality is enabled."],
      },
      {
        title: "2.2 Through Bookfleet Support",
        body: [
          "Customers may contact Bookfleet Support and request account and personal-data deletion.",
          "Customers should provide sufficient account information to allow Bookfleet to identify the account and process the request.",
        ],
        contact: true,
      },
    ],
  },
  {
    id: 3,
    title: "Identity Verification",
    body: [
      "Before processing a deletion request, Bookfleet may verify the identity and authority of the person making the request.",
      "Verification may take place through the Customer App or Bookfleet Support.",
      "Reasonable verification may include confirmation through registered contact details or other appropriate account-verification information.",
      "Bookfleet may request additional information where reasonably necessary to prevent unauthorised deletion requests or protect customer accounts.",
    ],
  },
  {
    id: 4,
    title: "Processing of Deletion Requests",
    body: [
      "Bookfleet will process valid deletion requests as soon as reasonably possible after receiving and verifying the request, subject to active bookings, applicable legal obligations and legitimate unresolved matters.",
      "Where deletion can be completed immediately, Bookfleet will proceed without unnecessary delay.",
      "Where deletion cannot be completed immediately, Bookfleet will inform the customer of the reason and process the request as soon as reasonably possible.",
    ],
  },
  {
    id: 5,
    title: "Active Bookings",
    body: [
      "Where a customer has an active or ongoing booking, account deletion will be processed after the active booking has been completed.",
      "This requirement helps ensure that Bookfleet can complete the delivery, maintain necessary communication, resolve delivery-related issues and fulfil relevant operational responsibilities.",
      "Customers may contact Bookfleet Support if they need clarification regarding an active booking and a pending deletion request.",
    ],
  },
  {
    id: 6,
    title: "Outstanding Payments, Disputes and Complaints",
    body: [
      "An outstanding payment, payment dispute, delivery complaint or other unresolved matter does not automatically prevent the customer from requesting account deletion.",
      "Bookfleet may proceed with account deletion while retaining only the relevant information reasonably necessary to:",
    ],
    list: [
      "Resolve outstanding payment matters.",
      "Investigate or respond to complaints.",
      "Address delivery-related disputes.",
      "Complete payment reconciliation.",
      "Establish, exercise or defend legal claims.",
      "Comply with applicable legal or regulatory requirements.",
    ],
    body2: [
      "The existence of an unresolved matter does not give Bookfleet unrestricted permission to retain all customer account information.",
    ],
  },
  {
    id: 7,
    title: "Information Deleted and Information Retained",
    body: [
      "After a valid deletion request is processed, Bookfleet will permanently delete the customer account and personal information that is no longer required for a lawful or legitimate retention purpose, subject to applicable technical and legal requirements.",
      "Certain information may need to be retained where required for:",
    ],
    list: [
      "Applicable statutory or regulatory obligations.",
      "Financial, accounting or transaction records.",
      "Outstanding payment reconciliation.",
      "Disputes, complaints or legal proceedings.",
      "Fraud prevention and investigation.",
      "Establishing, exercising or defending legal claims.",
    ],
    body2: [
      "Bookfleet will seek to retain only the information necessary for the relevant purpose.",
      "Where legally and technically appropriate, retained information may be anonymised or securely disposed of when it is no longer required.",
    ],
  },
  {
    id: 8,
    title: "Retention of Legally Required Information",
    body: [
      "Information that must be retained under applicable law will be preserved for the relevant legally required period.",
      "Such retained information will not be treated as an active customer account merely because some records remain in Bookfleet's systems.",
      "Access and processing of retained information should be limited to the purposes for which retention is necessary, subject to applicable law.",
      "Once the applicable retention requirement or other legitimate retention purpose ends, the information will be considered for deletion or appropriate disposal.",
    ],
  },
  {
    id: 9,
    title: "Confirmation of Successful Deletion",
    body: [
      "After a deletion request has been successfully processed, Bookfleet will provide confirmation through:",
    ],
    list: [
      "A notification in the Customer App, where available.",
      "An email to the customer's registered email address.",
    ],
    body2: [
      "Where a request is delayed or cannot be fully completed because of an active booking, verification issue or applicable retention obligation, Bookfleet will communicate the relevant reason through an appropriate available support channel.",
    ],
  },
  {
    id: 10,
    title: "Permanent Account Deletion and Re-registration",
    body: [
      "Account deletion is intended to be permanent.",
      "After successful deletion, the customer will no longer be able to access the deleted account.",
      "A customer who wishes to use Bookfleet again must register a new account and will be subject to applicable account-registration, identity-verification and platform requirements.",
      "Bookfleet does not guarantee that previously deleted account information, booking history, preferences or profile details can be restored.",
    ],
  },
  {
    id: 11,
    title: "Deletion of Information Held by Third-Party Service Providers",
    body: [
      "Bookfleet may rely on external technology infrastructure, hosting, payment-processing and other service providers to operate its services.",
      "Where customer personal information is processed by such providers on Bookfleet's behalf, Bookfleet will take appropriate steps, subject to applicable arrangements and law, to address deletion requirements.",
      "Certain records may continue to be held by third-party providers where retention is independently required by law or necessary for their legitimate legal obligations.",
    ],
  },
  {
    id: 12,
    title: "Limitations and Legal Exceptions",
    body: [
      "A deletion request does not override lawful retention requirements or prevent Bookfleet from retaining information necessary for legitimate unresolved matters.",
      "Bookfleet may delay or limit deletion to the extent reasonably necessary where:",
    ],
    list: [
      "An active booking has not been completed.",
      "The identity or authority of the requester cannot be verified.",
      "Information must be retained under applicable law.",
      "Relevant records are required for an unresolved dispute, complaint, payment matter or legal proceeding.",
    ],
    body2: [
      "Where a request cannot be completed immediately, Bookfleet will communicate the reason and take steps to complete the deletion as soon as reasonably possible, subject to applicable law.",
    ],
  },
  {
    id: 13,
    title: "Changes to This Policy",
    body: [
      "Bookfleet may update this Policy to reflect changes in its services, technology, operational practices or applicable legal requirements.",
      "The updated Policy will be published on the Bookfleet website with a revised \"Last Updated\" date.",
    ],
  },
  {
    id: 14,
    title: "Contact and Support",
    body: [
      "For account deletion requests, personal-data deletion requests or questions about this Policy, customers may contact Bookfleet Support.",
      "Customers should provide sufficient information to identify their account and explain the nature of their request.",
    ],
    contact: true,
  },
  {
    id: 15,
    title: "Governing Law",
    body: [
      "This Policy shall be interpreted in accordance with the laws of India and applicable data protection and privacy requirements.",
      "Any disputes shall be handled by competent courts or authorities in accordance with applicable law.",
    ],
  },
];

function DataDeletionPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border bg-muted/40 py-14">
          <div className="container-page">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                <Trash2 className="size-6 text-brand" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Data Deletion Policy</h1>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              Effective Date: 17 November 2026 &bull; Last Updated: 17 November 2026 &bull; Legal Entity:{" "}
              <span className="font-medium text-foreground">ZIPTO HYPERLOGISTICS PRIVATE LIMITED</span>
            </p>
          </div>
        </section>

        {/* ── Content ── */}
        <div className="container-page py-12">
          <div className="mx-auto max-w-3xl space-y-10">

            {/* Intro banner */}
            <div className="rounded-2xl border border-brand/20 bg-brand/5 p-6">
              <p className="text-sm font-semibold text-foreground">BOOKFLEET® — MOVE ANYTHING. ANYTIME.</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                This Data Deletion Policy explains how customers can request deletion of their
                accounts and personal information from Bookfleet, and how such requests are
                handled. Please read this Policy together with the Customer Privacy Policy and
                Customer Terms &amp; Conditions.
              </p>
            </div>

            {/* Sections */}
            {SECTIONS.map((section) => (
              <section key={section.id} className="scroll-mt-24" id={`section-${section.id}`}>
                <h2 className="mb-4 text-lg font-extrabold">
                  <span className="mr-2 text-brand">{section.id}.</span>
                  {section.title}
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {section.body?.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  {section.list && (
                    <ul className="ml-4 list-disc space-y-1.5 pl-2">
                      {section.list.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {(section as any).body2?.map((para: string, i: number) => (
                    <p key={`b2-${i}`} className="pt-1">{para}</p>
                  ))}
                  {(section as any).contact && <ContactInline />}
                  {(section as any).subsections?.map((sub: any, si: number) => (
                    <div key={si} className="pt-2">
                      <h3 className="mb-2 text-sm font-bold text-foreground">{sub.title}</h3>
                      <div className="space-y-2">
                        {sub.body?.map((p: string, i: number) => <p key={i}>{p}</p>)}
                        {sub.contact && <ContactInline />}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            {/* Contact block */}
            <div className="rounded-2xl border border-border bg-muted/30 p-6">
              <h2 className="mb-4 text-base font-extrabold">Contact Information</h2>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Brand:</span> Bookfleet®
                </p>
                <p>
                  <span className="font-semibold text-foreground">Legal Entity:</span> ZIPTO HYPERLOGISTICS PRIVATE LIMITED
                </p>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-brand" />
                  <a href="mailto:support@bookfleet.in" className="text-brand underline-offset-2 hover:underline">
                    support@bookfleet.in
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-brand" />
                  <a href="tel:+919090029996" className="text-brand underline-offset-2 hover:underline">
                    +91 9090029996
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <p>
                    781, Saheed Nagar, 780, Maharishi College Road,
                    <br />
                    Bhubaneswar, Khordha – 751007, Odisha, India.
                  </p>
                </div>
              </div>
            </div>

            <p className="pb-4 text-center text-xs text-muted-foreground">
              Bookfleet® — Move Anything. Anytime. &bull; A brand of ZIPTO HYPERLOGISTICS PRIVATE LIMITED
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function ContactInline() {
  return (
    <div className="mt-1 space-y-1.5 rounded-xl border border-border bg-muted/40 px-4 py-3">
      <div className="flex items-center gap-2">
        <Mail className="size-3.5 shrink-0 text-brand" />
        <a href="mailto:support@bookfleet.in" className="text-sm text-brand underline-offset-2 hover:underline">
          support@bookfleet.in
        </a>
      </div>
      <div className="flex items-center gap-2">
        <Mail className="size-3.5 shrink-0 text-brand" />
        <a href="tel:+919090029996" className="text-sm text-brand underline-offset-2 hover:underline">
          +91 9090029996
        </a>
      </div>
    </div>
  );
}
