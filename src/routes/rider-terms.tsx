import { createFileRoute } from "@tanstack/react-router";
import { FileText, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/rider-terms")({
  head: () => ({
    meta: [
      { title: "Rider Terms & Conditions | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet Delivery Partner Agreement — the terms of engagement governing the relationship between Bookfleet and registered delivery partners.",
      },
      { property: "og:title", content: "Rider Terms & Conditions | Bookfleet" },
    ],
  }),
  component: RiderTermsPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Purpose and Scope",
    body: [
      "Bookfleet operates a technology-driven logistics platform that connects individuals and businesses with delivery partners for on-demand goods movement, subject to service availability.",
      "The Bookfleet platform facilitates delivery bookings, connects customers with available delivery partners and provides technology-enabled coordination of delivery activities.",
      "This Agreement establishes the contractual terms governing a Delivery Partner's participation in the Bookfleet platform.",
    ],
  },
  {
    id: 2,
    title: "Independent Service Provider Relationship",
    body: [
      "The Delivery Partner participates in the Bookfleet platform as an independent service provider and not as an employee of Bookfleet, subject to applicable law and the actual nature of the working relationship.",
      "Nothing in this Agreement is intended to create an employer-employee relationship, partnership, joint venture or agency relationship beyond the limited authority necessary to perform an accepted delivery assignment.",
      "The Delivery Partner is responsible for their own independent service activities, vehicle, operating expenses, statutory responsibilities and applicable tax obligations.",
      "The Delivery Partner is not entitled to employee benefits, paid leave, fixed salary or other employment benefits merely by participating in the Bookfleet platform, except where required under applicable law.",
      "The parties acknowledge that the legal classification of their relationship will be determined in accordance with applicable law and the actual circumstances of the engagement, irrespective of the terminology used in this Agreement.",
    ],
  },
  {
    id: 3,
    title: "Registration and Verification",
    body: [
      "Individuals wishing to participate as Bookfleet Delivery Partners must complete the registration and onboarding process.",
      "Delivery Partners must provide accurate, complete and current information, including the information and documents requested during onboarding.",
      "Depending on the applicable delivery category and legal requirements, verification may include:",
    ],
    list: [
      "Identity information and proof.",
      "Mobile number and contact information.",
      "Address information.",
      "Vehicle registration documents.",
      "Valid driving licence, where applicable.",
      "Vehicle insurance and other legally required documents.",
      "Bank or payment details necessary for settlements.",
      "Other information reasonably required for onboarding and verification.",
    ],
    body2: [
      "Delivery Partners must ensure that all submitted documents remain valid and up to date.",
      "Bookfleet may reject, restrict or suspend onboarding where information is inaccurate, incomplete, misleading or cannot be reasonably verified.",
    ],
  },
  {
    id: 4,
    title: "Availability and Working Flexibility",
    body: [
      "Delivery Partners may independently choose when to access the Partner App and make themselves available for delivery assignments.",
      "Delivery Partners are not required to follow fixed working hours merely because they are registered on the platform.",
      "Going online indicates availability to receive potential delivery notifications. It does not guarantee that a booking will be offered or accepted.",
      "Delivery Partners may go offline or stop accepting new delivery assignments at their discretion.",
      "Bookfleet does not guarantee a minimum number of delivery assignments, working hours, earnings or monthly income.",
    ],
  },
  {
    id: 5,
    title: "Delivery Assignment and Acceptance",
    body: [
      "When delivery bookings become available, the Partner App may notify eligible and available Delivery Partners.",
      "Delivery Partners may review the available booking information and independently decide whether to accept or decline an assignment.",
      "A booking becomes an accepted assignment when the Delivery Partner accepts it through the Partner App in accordance with the platform workflow.",
      "Delivery Partners must not accept assignments that they cannot reasonably complete or that involve goods they reasonably believe to be unlawful, dangerous or prohibited.",
      "Once an assignment is accepted, the Delivery Partner must make reasonable efforts to complete the delivery in accordance with this Agreement and the applicable platform procedures.",
    ],
  },
  {
    id: 6,
    title: "Pickup and Delivery Responsibilities",
    body: ["After accepting a delivery assignment, the Delivery Partner must follow the applicable pickup and delivery workflow."],
    subsections: [
      {
        title: "6.1 Before Pickup",
        list: [
          "Proceed to the designated pickup location.",
          "Follow the pickup information displayed in the Partner App.",
          "Contact the sender where reasonably necessary.",
          "Verify the pickup through the applicable OTP procedure.",
          "Update the relevant booking status through the Partner App.",
        ],
      },
      {
        title: "6.2 After Pickup",
        list: [
          "Take reasonable care of the goods.",
          "Keep the goods secure during transportation.",
          "Follow the designated delivery information.",
          "Maintain accurate delivery progress and app-status updates.",
          "Avoid unauthorised handover or diversion of the goods.",
        ],
      },
      {
        title: "6.3 At Delivery",
        list: [
          "Proceed to the designated drop-off location.",
          "Contact the recipient where reasonably necessary.",
          "Follow the applicable recipient OTP verification procedure.",
          "Complete the delivery confirmation through the Partner App.",
          "Ensure that the payment or cash-collection status is accurately recorded where applicable.",
        ],
      },
    ],
    body2: ["Delivery Partners must not falsely mark a pickup or delivery as completed."],
  },
  {
    id: 7,
    title: "Care, Handling and Responsibility for Goods",
    body: [
      "Delivery Partners must exercise reasonable care while collecting, handling, transporting and delivering customer goods.",
      "Delivery Partners must not intentionally damage, misuse, open, consume, alter, conceal, divert or unlawfully retain customer goods.",
      "Goods must be transported with reasonable care and in a manner appropriate to their declared nature and the available delivery service.",
      "Where goods are lost, damaged, delayed, tampered with or otherwise affected during a delivery, Bookfleet may investigate the circumstances.",
      "Responsibility will be assessed based on relevant facts, including:",
    ],
    list: [
      "The condition of the goods at pickup, where ascertainable.",
      "Packaging and handling circumstances.",
      "Delivery instructions and recorded app information.",
      "The conduct of the Delivery Partner and other relevant persons.",
      "Available evidence and communications.",
      "Applicable legal requirements.",
    ],
    body2: [
      "Nothing in this Agreement creates automatic or unlimited liability for a Delivery Partner for every loss or damage incident, irrespective of responsibility or circumstances.",
    ],
  },
  {
    id: 8,
    title: "Prohibited Goods and Legal Compliance",
    body: [
      "Delivery Partners must not knowingly accept, collect or transport goods prohibited under applicable law or the Bookfleet Prohibited Items Policy.",
      "Delivery Partners must exercise reasonable caution where goods appear suspicious, dangerous, unlawful or inconsistent with the declared booking information.",
      "Delivery Partners may refuse to handle or transport goods they reasonably believe are prohibited or unsafe.",
      "Any suspected prohibited-goods incident should be reported through the available Bookfleet reporting or support channel.",
      "Delivery Partners must comply with applicable laws and regulations relating to transportation, vehicle operation, road safety and handling of goods.",
    ],
  },
  {
    id: 9,
    title: "Vehicle, Documents and Operating Expenses",
    body: [
      "Delivery Partners are responsible for arranging and maintaining their own vehicles suitable for the delivery assignments they accept.",
      "Delivery Partners must maintain all legally required vehicle documents, including registration, insurance and applicable permits.",
      "Delivery Partners must hold a valid driving licence where required by law for the vehicle being operated.",
      "Delivery Partners are responsible for their own vehicle maintenance, fuel, repairs, parking charges, mobile connectivity and other ordinary operating expenses, unless a separate written arrangement provides otherwise.",
      "Vehicles used for delivery must be maintained in a roadworthy and legally compliant condition.",
    ],
  },
  {
    id: 10,
    title: "Safety and Professional Conduct",
    body: ["Delivery Partners must:"],
    list: [
      "Follow applicable traffic and road-safety laws.",
      "Operate vehicles responsibly and safely.",
      "Treat customers, recipients, other delivery partners and members of the public respectfully.",
      "Avoid abusive, threatening, discriminatory or unlawful behaviour.",
      "Avoid driving under the influence of alcohol or prohibited substances.",
      "Protect customer goods from avoidable damage or loss.",
      "Avoid fraudulent activity, false delivery confirmations or manipulation of booking records.",
      "Maintain professional conduct while representing the Bookfleet platform.",
      "Follow reasonable platform safety and delivery procedures.",
    ],
    body2: [
      "Delivery Partners must not use the platform for unlawful activities or personal purposes unrelated to accepted delivery assignments.",
    ],
  },
  {
    id: 11,
    title: "Earnings, Settlements and Cash Handling",
    body: [
      "Delivery Partners may receive delivery-based earnings or settlements for completed eligible assignments according to the applicable platform rates and transaction records.",
      "Earnings may depend on the relevant booking, accepted delivery terms, completion status and applicable platform calculations.",
      "Bookfleet does not guarantee a fixed salary, minimum earnings or a particular number of assignments.",
      "Where cash payment is collected from a customer, the Delivery Partner must collect only the applicable amount displayed or authorised through the booking workflow.",
      "Cash collections must be accurately recorded through the Partner App and handled in accordance with Bookfleet's payment and settlement procedures.",
      "Delivery Partners must not demand unauthorised additional amounts from customers.",
      "Any payment discrepancy, missing settlement or transaction dispute should be reported to Bookfleet Support.",
    ],
  },
  {
    id: 12,
    title: "Customer Information and Confidentiality",
    body: [
      "Delivery Partners may receive limited customer information necessary to complete an accepted delivery, including sender and receiver names, mobile numbers and pickup/drop-off locations.",
      "Such information must only be used for legitimate delivery-related purposes.",
      "Delivery Partners must not:",
    ],
    list: [
      "Disclose customer contact information to unauthorised persons.",
      "Use customer information for personal marketing or unrelated communication.",
      "Retain or misuse customer information after it is no longer necessary for the delivery or a lawful purpose.",
      "Share customer information on social media or public platforms without lawful authority.",
      "Use customer information for harassment, fraud or any unrelated activity.",
    ],
    body2: [
      "Delivery Partners must follow applicable privacy and data-protection requirements and the Bookfleet Rider Privacy Policy.",
    ],
  },
  {
    id: 13,
    title: "Platform Usage and Account Security",
    body: [
      "Delivery Partners must use the Partner App in accordance with its intended functionality and applicable platform instructions.",
      "Login credentials, OTPs and account-access information must be kept confidential.",
      "Delivery Partners must not allow unauthorised persons to operate their accounts.",
      "Delivery Partners must not manipulate GPS information, booking status, delivery confirmations, earnings records or other platform information.",
      "Suspected account compromise, technical issues or unauthorised access should be reported to Bookfleet Support.",
    ],
  },
  {
    id: 14,
    title: "Complaints, Incidents and Support",
    body: ["Delivery Partners should promptly report relevant incidents involving:"],
    list: [
      "Customer complaints.",
      "Goods loss or damage.",
      "Pickup or delivery disputes.",
      "Payment discrepancies.",
      "Road accidents or safety incidents.",
      "Suspected prohibited goods.",
      "Technical or account-access problems.",
    ],
    body2: [
      "Bookfleet may review available booking information, communications, transaction records and other relevant evidence to investigate reported incidents.",
      "Delivery Partners must reasonably cooperate with legitimate investigations and provide accurate information.",
    ],
  },
  {
    id: 15,
    title: "Suspension and Termination",
    body: [
      "Bookfleet may restrict, suspend or terminate a Delivery Partner's platform access where justified by circumstances including:",
    ],
    list: [
      "Fraud or suspected fraudulent conduct.",
      "Repeated or serious policy violations.",
      "Unsafe driving or serious safety concerns.",
      "Misconduct or customer harassment.",
      "Misuse or disclosure of customer information.",
      "False booking or delivery records.",
      "Transporting prohibited goods.",
      "Invalid, expired or misleading registration documents.",
      "Unlawful conduct or legal requirements.",
    ],
    body2: [
      "Depending on the seriousness and urgency of the matter, Bookfleet may impose temporary restrictions while an investigation is conducted.",
      "Where appropriate and reasonably practicable, the Delivery Partner will be informed of the relevant concern and given an opportunity to provide an explanation.",
      "Nothing in this Agreement prevents Bookfleet from taking immediate action where reasonably necessary to address an urgent safety, security or legal concern.",
      "Outstanding eligible earnings and unresolved payment matters will be handled in accordance with applicable platform procedures and law.",
    ],
  },
  {
    id: 16,
    title: "Voluntary Discontinuation of Services",
    body: [
      "A Delivery Partner may stop accepting new delivery assignments and discontinue participation on the platform at their discretion.",
      "A Delivery Partner who has already accepted an active assignment should make reasonable efforts to complete it or promptly contact Bookfleet Support to arrange an appropriate resolution or handover.",
      "Delivery Partners must not abandon customer goods or leave an active delivery unresolved without taking reasonable steps to protect the goods and notify Bookfleet.",
      "Any outstanding payment, cash collection, customer-goods or other legitimate obligation arising from an accepted assignment must be appropriately resolved.",
      "Discontinuing platform participation does not remove rights or obligations that have already arisen under applicable law or an accepted delivery assignment.",
    ],
  },
  {
    id: 17,
    title: "Insurance and Risk",
    body: [
      "Delivery Partners are responsible for maintaining legally required vehicle insurance and other insurance applicable to their own activities.",
      "Bookfleet does not represent under this Agreement that it provides personal accident insurance, health insurance, vehicle insurance, goods-in-transit insurance or other insurance benefits to Delivery Partners.",
      "Any future insurance or protection arrangement, if introduced, will be governed by its separate applicable terms.",
      "Nothing in this Agreement excludes any responsibility or protection that cannot lawfully be excluded under applicable law.",
    ],
  },
  {
    id: 18,
    title: "Indemnity and Legal Responsibility",
    body: [
      "Delivery Partners are responsible for their own unlawful acts, intentional misconduct, fraud and breaches of applicable law.",
      "Where a Delivery Partner's proven misconduct, negligence or contractual breach causes loss or damage to Bookfleet or another person, responsibility and any appropriate remedy will be assessed according to the circumstances and applicable law.",
      "Nothing in this Agreement creates unlimited or automatic financial liability for a Delivery Partner irrespective of fault, causation or applicable legal requirements.",
    ],
  },
  {
    id: 19,
    title: "Changes to This Agreement",
    body: [
      "Bookfleet may revise this Agreement to reflect changes in platform functionality, delivery procedures, operational requirements or applicable law.",
      "Material changes will be communicated through appropriate platform or other available communication channels where required.",
      "Continued use of the platform after applicable changes take effect will be subject to the revised terms, to the extent permitted by law.",
    ],
  },
  {
    id: 20,
    title: "Governing Law and Disputes",
    body: [
      "This Agreement shall be governed by and interpreted in accordance with the laws of India.",
      "Any disputes arising from this Agreement shall be addressed in accordance with applicable law and by competent courts or authorities.",
    ],
  },
  {
    id: 21,
    title: "Acceptance of Agreement",
    body: [
      "By registering as a Delivery Partner, accepting the applicable contractual terms and using the Bookfleet Partner App to provide delivery services, the Delivery Partner acknowledges that they have had an opportunity to review this Agreement and agree to comply with its applicable provisions.",
      "Where required, Bookfleet may obtain electronic acceptance or other appropriate confirmation through its onboarding process.",
    ],
  },
];

function RiderTermsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border bg-muted/40 py-14">
          <div className="container-page">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                <FileText className="size-6 text-brand" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal — Riders</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Delivery Partner Agreement</h1>
                <p className="mt-1 text-sm text-muted-foreground">Rider Terms of Engagement</p>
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
              <p className="text-sm font-semibold text-foreground">BOOKFLEET® DELIVERY PARTNER AGREEMENT</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                This Agreement governs the relationship between ZIPTO HYPERLOGISTICS PRIVATE
                LIMITED (Bookfleet®) and the individual delivery partner who registers and provides
                delivery services through the Bookfleet Partner App. By registering and accepting
                delivery assignments, you agree to the terms of this Agreement.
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
                    <div key={si} className="rounded-xl border border-border bg-muted/30 p-4">
                      <h3 className="mb-2 text-sm font-bold text-foreground">{sub.title}</h3>
                      {sub.body?.map((p: string, i: number) => (
                        <p key={i} className="mb-2">{p}</p>
                      ))}
                      {sub.list && (
                        <ul className="ml-4 list-disc space-y-1 pl-2">
                          {sub.list.map((item: string, i: number) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      )}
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
