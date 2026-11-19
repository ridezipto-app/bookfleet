import { createFileRoute } from "@tanstack/react-router";
import { Trash2, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/rider-data-deletion")({
  head: () => ({
    meta: [
      { title: "Rider Data Deletion Policy | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet Rider Data Deletion Policy — how registered delivery partners can request deletion of their Partner App accounts and personal information.",
      },
      { property: "og:title", content: "Rider Data Deletion Policy | Bookfleet" },
    ],
  }),
  component: RiderDataDeletionPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction",
    body: [
      "This Rider Data Deletion Policy explains how registered Bookfleet delivery partners can request deletion of their Partner App accounts and personal information.",
      "Bookfleet is the brand operated by ZIPTO HYPERLOGISTICS PRIVATE LIMITED (\"Bookfleet\", \"we\", \"us\" or \"our\").",
      "This Policy applies to delivery partners registered on or using the Bookfleet Partner App.",
      "It should be read together with the Bookfleet Rider Privacy Policy and Rider Agreement.",
    ],
  },
  {
    id: 2,
    title: "How to Request Account and Data Deletion",
    body: ["Delivery partners may request account and personal-data deletion through either of the following channels."],
    subsections: [
      {
        title: "2.1 Through the Partner App",
        body: ["Riders may use the dedicated account-deletion option in the Partner App, where the functionality is enabled."],
      },
      {
        title: "2.2 Through Bookfleet Support",
        body: [
          "Riders may contact Bookfleet Support and request deletion of their account and associated personal information.",
          "Riders should provide sufficient information to identify their registered account.",
        ],
        contact: true,
      },
    ],
  },
  {
    id: 3,
    title: "Identity Verification",
    body: [
      "Before processing a deletion request, Bookfleet may verify the identity and authority of the person submitting the request.",
      "Verification may be completed through the Partner App or Bookfleet Support.",
      "Reasonable verification may include confirmation through registered contact details, account authentication or other appropriate verification information.",
      "Additional information may be requested where reasonably necessary to prevent unauthorised account deletion.",
    ],
  },
  {
    id: 4,
    title: "Processing of Deletion Requests",
    body: [
      "Bookfleet will process valid deletion requests as soon as reasonably possible after receiving and verifying the request, subject to active delivery assignments, legitimate unresolved matters and applicable legal requirements.",
      "Where deletion can be completed immediately, Bookfleet will proceed without unnecessary delay.",
      "Where deletion cannot be completed immediately, Bookfleet will inform the rider of the reason and take appropriate steps to process the request as soon as reasonably possible.",
    ],
  },
  {
    id: 5,
    title: "Active Delivery Assignments",
    body: [
      "Where a rider has accepted an active delivery assignment, account deletion will be processed after the delivery has been completed or appropriately resolved.",
      "This requirement helps ensure:",
    ],
    list: [
      "Customer goods are not abandoned.",
      "Active delivery assignments are appropriately completed or handed over.",
      "Pickup and delivery records remain accurate.",
      "Relevant customer and operational matters are resolved.",
      "Delivery-related responsibilities are appropriately addressed.",
    ],
    body2: ["A rider must contact Bookfleet Support where an accepted delivery cannot be completed."],
  },
  {
    id: 6,
    title: "Outstanding Earnings, Cash Collections and Settlements",
    body: [
      "Outstanding earnings, cash collections, payment discrepancies or settlement matters do not automatically prevent account deletion.",
      "Bookfleet may delete the rider's account while retaining only the relevant information reasonably necessary to:",
    ],
    list: [
      "Reconcile outstanding earnings.",
      "Verify cash collections.",
      "Resolve payment discrepancies.",
      "Complete financial settlements.",
      "Investigate transaction-related complaints.",
      "Comply with applicable legal and accounting obligations.",
      "Establish, exercise or defend legal claims.",
    ],
    body2: [
      "The existence of outstanding financial matters does not give Bookfleet unrestricted permission to retain all rider account information.",
    ],
  },
  {
    id: 7,
    title: "Information Deleted and Information Retained",
    body: [
      "Following a valid deletion request, Bookfleet will permanently delete the rider account and personal information that is no longer required for a lawful or legitimate retention purpose, subject to applicable technical and legal requirements.",
      "Information that may need to be retained includes only the relevant records necessary for:",
    ],
    list: [
      "Statutory or regulatory compliance.",
      "Financial and accounting requirements.",
      "Outstanding settlement reconciliation.",
      "Fraud prevention and investigation.",
      "Disputes, complaints or legal proceedings.",
      "Establishing, exercising or defending legal claims.",
    ],
    body2: [
      "Bookfleet will seek to retain only the information necessary for the relevant purpose.",
      "Where legally and technically appropriate, retained information may be anonymised or securely disposed of when it is no longer required.",
    ],
  },
  {
    id: 8,
    title: "Retention of Identity, Vehicle and Financial Records",
    body: [
      "Certain rider identity, vehicle, verification and financial records may need to be retained where required by applicable law or legitimate unresolved obligations.",
      "Such information will be retained only for the relevant purpose and applicable period.",
      "Retained information will not automatically remain available for ordinary platform use merely because some records are preserved.",
      "Once the applicable retention requirement or legitimate purpose ends, the information will be considered for deletion or appropriate disposal.",
    ],
  },
  {
    id: 9,
    title: "Permanent Account Deletion",
    body: ["Account deletion is intended to be permanent. After successful deletion:"],
    list: [
      "The rider will no longer be able to access the deleted Partner App account.",
      "The deleted account will no longer be available for ordinary platform participation.",
      "Previously associated profile information and account details will not be restored as part of the deletion process.",
      "Any legally required or otherwise legitimately retained records will remain subject to the applicable retention restrictions.",
    ],
    body2: [
      "A rider who wishes to return to Bookfleet must complete a new registration and verification process.",
      "Re-registration will be subject to applicable eligibility, verification and account-registration requirements.",
    ],
  },
  {
    id: 10,
    title: "Confirmation of Successful Deletion",
    body: ["After a deletion request has been successfully processed, Bookfleet will provide confirmation through:"],
    list: [
      "A notification in the Partner App, where available.",
      "An email to the rider's registered email address.",
    ],
    body2: [
      "Where a request is delayed or cannot be fully completed because of an active delivery, verification issue or applicable retention requirement, Bookfleet will communicate the relevant reason through an appropriate available support channel.",
    ],
  },
  {
    id: 11,
    title: "Deletion of Information Held by Third-Party Service Providers",
    body: [
      "Bookfleet may use external cloud infrastructure, technology services, payment processors and other service providers to operate the Partner App.",
      "Where rider information is processed by such providers on Bookfleet's behalf, Bookfleet will take appropriate steps, subject to applicable arrangements and law, to address deletion requirements.",
      "Certain information may continue to be held by third-party providers where retention is independently required by law or necessary for their legitimate legal obligations.",
    ],
  },
  {
    id: 12,
    title: "Limitations and Legal Exceptions",
    body: [
      "A deletion request does not override lawful retention requirements or remove legitimate obligations relating to previously accepted delivery assignments.",
      "Bookfleet may delay or limit deletion to the extent reasonably necessary where:",
    ],
    list: [
      "An accepted active delivery has not been completed or appropriately resolved.",
      "The identity or authority of the requester cannot be verified.",
      "Information must be retained under applicable law.",
      "Relevant records are required for outstanding financial reconciliation.",
      "Information is necessary for an unresolved complaint, dispute or legal proceeding.",
    ],
    body2: [
      "Where a request cannot be completed immediately, Bookfleet will communicate the reason and take steps to complete the deletion as soon as reasonably possible, subject to applicable law.",
    ],
  },
  {
    id: 13,
    title: "Changes to This Policy",
    body: [
      "Bookfleet may update this Policy to reflect changes in its platform, technology, operational procedures or applicable legal requirements.",
      "The updated version will be published on the Bookfleet website or another appropriate platform communication channel with a revised \"Last Updated\" date.",
    ],
  },
  {
    id: 14,
    title: "Contact and Support",
    body: [
      "For rider account deletion requests, personal-data deletion requests or questions regarding this Policy, delivery partners may contact Bookfleet Support.",
      "Riders should provide sufficient information to identify their account and explain the nature of their request.",
    ],
  },
  {
    id: 15,
    title: "Governing Law",
    body: [
      "This Policy shall be governed by and interpreted in accordance with the laws of India and applicable data protection and privacy requirements.",
      "Any disputes shall be handled by competent courts or authorities in accordance with applicable law.",
    ],
  },
];

function RiderDataDeletionPage() {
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
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal — Riders</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Rider Data Deletion Policy</h1>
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
                This Policy explains how registered delivery partners can request deletion of their
                Partner App accounts and personal information. Please read it together with the
                Rider Privacy Policy and Rider Agreement.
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
                  {(section as any).subsections?.map((sub: any, si: number) => (
                    <div key={si} className="pt-2">
                      <h3 className="mb-2 text-sm font-bold text-foreground">{sub.title}</h3>
                      <div className="space-y-2">
                        {sub.body?.map((p: string, i: number) => <p key={i}>{p}</p>)}
                        {sub.contact && (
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
                        )}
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
                <p><span className="font-semibold text-foreground">Brand:</span> Bookfleet®</p>
                <p><span className="font-semibold text-foreground">Legal Entity:</span> ZIPTO HYPERLOGISTICS PRIVATE LIMITED</p>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-brand" />
                  <a href="mailto:support@bookfleet.in" className="text-brand underline-offset-2 hover:underline">support@bookfleet.in</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-brand" />
                  <a href="tel:+919090029996" className="text-brand underline-offset-2 hover:underline">+91 9090029996</a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <p>781, Saheed Nagar, 780, Maharishi College Road,<br />Bhubaneswar, Khordha – 751007, Odisha, India.</p>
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
