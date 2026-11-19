import { createFileRoute } from "@tanstack/react-router";
import { FileText, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/rider-terms-conditions")({
  head: () => ({
    meta: [
      { title: "Rider Terms & Conditions | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet Rider Terms & Conditions — the platform usage terms governing registered delivery partners accessing the Bookfleet Partner App.",
      },
      { property: "og:title", content: "Rider Terms & Conditions | Bookfleet" },
    ],
  }),
  component: RiderTermsConditionsPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction",
    body: [
      "These Rider Terms & Conditions (\"Terms\") govern access to and use of the Bookfleet Partner App and associated platform services by registered delivery partners.",
      "Bookfleet is the brand operated by ZIPTO HYPERLOGISTICS PRIVATE LIMITED (\"Bookfleet\", \"we\", \"us\" or \"our\").",
      "Bookfleet operates a technology-driven logistics platform connecting individuals and businesses with delivery partners for on-demand goods movement, subject to service availability.",
      "These Terms apply to all individuals accessing or using the Partner App as delivery partners.",
      "By registering, accessing or using the Partner App, you agree to comply with these Terms, the Bookfleet Rider Agreement, Rider Privacy Policy and other applicable platform policies.",
    ],
  },
  {
    id: 2,
    title: "Eligibility and Registration",
    body: [
      "Only registered and verified delivery partners whose accounts have been approved by Bookfleet may use the Partner App to provide delivery services.",
      "Riders must complete the applicable registration and verification process.",
      "Riders must provide accurate, complete and current registration information and supporting documents.",
      "Riders must maintain valid identification, driving licences, vehicle registration, insurance and other legally required documents applicable to their delivery activities.",
      "Bookfleet may reject or restrict registration where required information is incomplete, inaccurate, misleading or cannot be reasonably verified.",
      "Riders must promptly update Bookfleet if relevant registration details or documents change.",
    ],
  },
  {
    id: 3,
    title: "Partner App Account and Security",
    body: ["Each Partner App account is personal to the registered delivery partner. Riders must not:"],
    list: [
      "Share their login credentials with unauthorised persons.",
      "Transfer or sell their accounts.",
      "Allow another person to operate their account.",
      "Create misleading or duplicate accounts.",
      "Provide false registration information.",
      "Misuse authentication credentials or OTPs.",
    ],
    body2: [
      "Riders are responsible for maintaining the confidentiality of their account credentials.",
      "Suspected unauthorised access, account compromise or misuse must be reported to Bookfleet promptly.",
      "Bookfleet may restrict access where account misuse or a security concern is reasonably suspected.",
    ],
  },
  {
    id: 4,
    title: "Availability and Platform Access",
    body: [
      "Registered riders may choose when to go online and make themselves available for delivery assignments.",
      "Going online does not guarantee a delivery assignment or minimum earnings.",
      "Available bookings may be notified through the Partner App to eligible delivery partners.",
      "Riders may independently accept or decline available assignments.",
      "Access to platform functionality may depend on account status, verification, device compatibility, connectivity and service availability.",
      "Bookfleet may modify, suspend or restrict specific platform functionality where reasonably necessary for maintenance, security, operational requirements or legal compliance.",
    ],
  },
  {
    id: 5,
    title: "Delivery Booking Acceptance",
    body: [
      "Riders may receive notifications relating to available delivery assignments.",
      "Riders must review the relevant booking information before accepting an assignment.",
      "Acceptance of a booking creates an obligation to make reasonable efforts to complete the assignment in accordance with the applicable platform workflow.",
      "Riders must not knowingly accept assignments involving prohibited, unlawful or unsafe goods.",
      "Riders must not accept assignments they cannot reasonably complete or for which they do not meet applicable legal or operational requirements.",
    ],
  },
  {
    id: 6,
    title: "Cancellation or Inability to Complete an Accepted Booking",
    body: [
      "Where a rider cannot complete an accepted booking because of an emergency, safety concern, vehicle issue, customer-related problem or other reasonable circumstance, the rider must promptly inform Bookfleet through the available Partner App or Support channels.",
      "Riders must follow the applicable resolution or handover process communicated by Bookfleet.",
      "Riders must not abandon customer goods, leave a delivery unresolved or falsely mark an assignment as completed.",
      "Where a delivery cannot continue, Bookfleet may coordinate an appropriate alternative arrangement, including cancellation, reassignment or return of goods, depending on the circumstances.",
      "Any payment or settlement consequences will be handled according to applicable platform rates, transaction records, relevant policies and applicable law.",
    ],
  },
  {
    id: 7,
    title: "Pickup and Delivery Requirements",
    body: ["Riders must follow the delivery procedures applicable to accepted assignments."],
    subsections: [
      {
        title: "7.1 Pickup",
        list: [
          "Proceed to the designated pickup location.",
          "Contact the sender where reasonably necessary.",
          "Verify pickup through the applicable OTP procedure.",
          "Update pickup status accurately through the Partner App.",
        ],
      },
      {
        title: "7.2 Transportation",
        list: [
          "Exercise reasonable care when handling customer goods.",
          "Keep goods secure during transportation.",
          "Follow the designated delivery instructions.",
          "Maintain accurate booking and delivery progress updates.",
        ],
      },
      {
        title: "7.3 Delivery",
        list: [
          "Proceed to the designated drop-off location.",
          "Contact the recipient where reasonably necessary.",
          "Complete the applicable recipient OTP verification.",
          "Update the delivery status accurately.",
          "Record payment or cash collection information where applicable.",
        ],
      },
    ],
    body2: ["Riders must not falsely confirm pickup, delivery or payment completion."],
  },
  {
    id: 8,
    title: "Customer Communication and Conduct",
    body: [
      "Riders may contact customers and recipients only for legitimate delivery-related coordination.",
      "Customer contact information must not be used for personal marketing, solicitation, harassment or unrelated communication.",
      "Riders must communicate respectfully with customers, recipients and members of the public.",
      "Riders must not engage in abusive, threatening, discriminatory, fraudulent or unlawful conduct.",
      "Any customer dispute, complaint or communication problem should be reported through the available Bookfleet channels.",
    ],
  },
  {
    id: 9,
    title: "GPS, Location and App Updates",
    body: [
      "Riders must use the Partner App in accordance with its intended functionality.",
      "Where location permissions are required for platform functionality, riders must provide the applicable device permissions.",
      "Riders must not:",
    ],
    list: [
      "Manipulate or falsify GPS or location information.",
      "Manipulate booking or delivery status.",
      "Misuse pickup or delivery OTPs.",
      "Falsify delivery completion.",
      "Manipulate earnings or settlement records.",
      "Interfere with platform functionality.",
    ],
    body2: [
      "Riders must maintain accurate booking updates and promptly report technical issues that prevent proper use of the Partner App.",
      "Location processing is governed by the Bookfleet Rider Privacy Policy.",
    ],
  },
  {
    id: 10,
    title: "Goods Handling and Prohibited Items",
    body: [
      "Riders must exercise reasonable care when collecting, transporting and delivering customer goods.",
      "Riders must not knowingly accept or transport goods prohibited under applicable law or the Bookfleet Prohibited Items Policy.",
      "Riders may refuse goods they reasonably believe are dangerous, unlawful or prohibited.",
      "Suspected prohibited items must be reported through available Bookfleet channels.",
      "Riders must not open, consume, misuse, conceal, divert or unlawfully retain customer goods.",
      "Where goods are lost, damaged, tampered with or otherwise affected, Bookfleet may investigate the circumstances and assess responsibility according to the available evidence and applicable law.",
    ],
  },
  {
    id: 11,
    title: "Payment, Earnings and Settlement",
    body: [
      "Rider earnings and settlements are based on applicable platform rates, eligible delivery assignments and relevant transaction records.",
      "Riders must follow the payment and settlement procedures communicated through the platform.",
      "Where customers pay in cash, riders must collect only the applicable authorised amount.",
      "Cash collections must be accurately recorded through the Partner App.",
      "Riders must not demand unauthorised additional payments from customers.",
      "Payment discrepancies, incorrect transaction entries or missing settlements should be reported to Bookfleet Support.",
      "Any applicable deduction, adjustment or settlement correction must be supported by relevant transaction records and handled in accordance with communicated platform settlement rules and applicable law.",
      "Bookfleet does not guarantee fixed earnings, a minimum number of bookings or a fixed income.",
    ],
  },
  {
    id: 12,
    title: "Customer Unavailability and Failed Delivery",
    body: [
      "If a customer or recipient is unavailable or refuses to receive the goods, the rider must contact the customer and Bookfleet through available channels.",
      "The rider must follow the instructions provided through the applicable resolution process.",
      "Where delivery remains unsuccessful, the rider must follow the applicable return-to-pickup process where required.",
      "Riders must not independently dispose of, retain, abandon or hand over customer goods to an unauthorised person.",
      "Relevant delivery status and return information must be accurately recorded through the Partner App.",
    ],
  },
  {
    id: 13,
    title: "Customer Complaints and Dispute Resolution",
    body: ["Bookfleet may investigate complaints or disputes involving delivery partners. An investigation may consider:"],
    list: [
      "Booking and delivery records.",
      "Pickup and delivery OTP confirmations.",
      "Relevant location and status information.",
      "Customer and rider communications.",
      "Payment and transaction records.",
      "Other relevant available evidence.",
    ],
    body2: [
      "Where reasonably practicable, the rider will be informed of the relevant concern and given an opportunity to explain or provide supporting information.",
      "Appropriate action will be determined based on the circumstances, available evidence and applicable law.",
      "A complaint will not automatically be treated as proven merely because it has been submitted.",
    ],
  },
  {
    id: 14,
    title: "Privacy and Confidentiality",
    body: [
      "Riders must protect customer information and confidential platform information obtained through the Partner App.",
      "Personal information may only be used for legitimate delivery and platform-related purposes.",
      "Riders must not disclose customer information to unauthorised persons or use it for unrelated purposes.",
      "The processing of rider personal information by Bookfleet is governed by the Bookfleet Rider Privacy Policy.",
      "Riders must follow applicable privacy and data-protection requirements.",
    ],
  },
  {
    id: 15,
    title: "Suspension and Account Restrictions",
    body: ["Bookfleet may suspend, restrict or terminate Partner App access where justified by circumstances including:"],
    list: [
      "Fraud or suspected fraudulent conduct.",
      "Account sharing or unauthorised access.",
      "False delivery or payment records.",
      "GPS or app-status manipulation.",
      "Serious customer misconduct.",
      "Safety violations.",
      "Transportation of prohibited goods.",
      "Misuse of customer information.",
      "Breach of platform policies.",
      "Invalid or misleading registration documents.",
      "Legal or regulatory requirements.",
    ],
    body2: [
      "Depending on the seriousness and urgency of the matter, Bookfleet may impose temporary restrictions while an investigation is conducted.",
      "Where appropriate and reasonably practicable, riders may be given an opportunity to provide an explanation.",
      "Nothing in these Terms prevents Bookfleet from taking immediate protective action where reasonably necessary to address an urgent safety, security or legal concern.",
    ],
  },
  {
    id: 16,
    title: "Platform Availability and Technical Issues",
    body: [
      "Bookfleet seeks to maintain reliable Partner App functionality but does not guarantee uninterrupted or error-free access.",
      "The Partner App may become temporarily unavailable due to maintenance, connectivity problems, technical issues, security incidents or circumstances outside Bookfleet's reasonable control.",
      "Riders should promptly report relevant technical issues through available support channels.",
      "Bookfleet may update, modify or discontinue platform features in accordance with applicable law and relevant contractual obligations.",
    ],
  },
  {
    id: 17,
    title: "Changes to These Terms",
    body: [
      "Bookfleet may revise these Terms to reflect changes in its services, platform functionality, operational practices or applicable law.",
      "Material changes will be communicated through appropriate platform or other available communication channels.",
      "Where applicable law requires additional notice or acceptance, Bookfleet will take the necessary steps before implementing the relevant changes.",
      "Riders should periodically review the current version of these Terms.",
    ],
  },
  {
    id: 18,
    title: "Relationship with Other Bookfleet Policies",
    body: ["These Terms should be read together with:"],
    list: [
      "Bookfleet Rider Agreement.",
      "Bookfleet Rider Privacy Policy.",
      "Bookfleet Rider Data Deletion Policy.",
      "Bookfleet Prohibited Items Policy.",
      "Other applicable platform policies and procedures.",
    ],
    body2: [
      "Where a specific subject is governed by a separate policy, that policy should be read alongside these Terms.",
    ],
  },
  {
    id: 19,
    title: "Contact and Support",
    body: [
      "For questions, complaints, payment discrepancies, technical issues or clarification regarding these Terms, riders may contact Bookfleet Support.",
      "Riders should provide relevant booking or account information when requesting assistance.",
    ],
  },
  {
    id: 20,
    title: "Governing Law",
    body: [
      "These Terms shall be governed by and interpreted in accordance with the laws of India.",
      "Any disputes shall be handled by competent courts or authorities in accordance with applicable law.",
    ],
  },
  {
    id: 21,
    title: "Acceptance of Terms",
    body: [
      "By registering, accessing or using the Bookfleet Partner App, the rider acknowledges that they have had an opportunity to review these Terms and agrees to comply with the applicable provisions.",
      "Where required, Bookfleet may obtain electronic acceptance or other appropriate confirmation through the Partner App.",
    ],
  },
];

function RiderTermsConditionsPage() {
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
                <h1 className="text-3xl font-extrabold md:text-4xl">Rider Terms & Conditions</h1>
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
                These Terms govern access to and use of the Bookfleet Partner App and associated
                platform services by registered delivery partners. By registering, accessing or
                using the Partner App, you agree to comply with these Terms and all applicable
                Bookfleet platform policies.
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
