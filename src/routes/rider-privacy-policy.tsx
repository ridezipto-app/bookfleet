import { createFileRoute } from "@tanstack/react-router";
import { Shield, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/rider-privacy-policy")({
  head: () => ({
    meta: [
      { title: "Rider Privacy Policy | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet Rider Privacy Policy — how we collect, use, store and share personal information relating to delivery partners on the Bookfleet Partner App.",
      },
      { property: "og:title", content: "Rider Privacy Policy | Bookfleet" },
    ],
  }),
  component: RiderPrivacyPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction",
    body: [
      "This Rider Privacy Policy explains how Bookfleet collects, uses, stores, processes and shares personal information relating to individuals registered as delivery partners on the Bookfleet Partner App.",
      "Bookfleet is the brand operated by ZIPTO HYPERLOGISTICS PRIVATE LIMITED (\"Bookfleet\", \"we\", \"us\" or \"our\").",
      "This Policy applies to delivery partners who register, access or provide delivery services through the Bookfleet Partner App and related platform services.",
      "This Policy should be read together with the Bookfleet Rider Agreement and Rider Terms & Conditions.",
    ],
  },
  {
    id: 2,
    title: "Information We Collect",
    body: ["Depending on the rider's registration, verification and platform activities, Bookfleet may collect the following categories of information."],
    subsections: [
      {
        title: "2.1 Registration and Personal Information",
        list: [
          "Full name.",
          "Mobile number.",
          "Email address.",
          "Residential or contact address.",
          "Profile photograph.",
          "Other account and contact information provided during registration.",
        ],
      },
      {
        title: "2.2 Identity and Verification Information",
        list: [
          "Identity details and supporting documents.",
          "Driving licence information, where applicable.",
          "Vehicle registration documents.",
          "Vehicle-related verification information.",
          "Other documents reasonably required for onboarding, verification and compliance.",
        ],
      },
      {
        title: "2.3 Banking and Payment Information",
        body: [
          "Where required for rider settlements, Bookfleet may collect relevant bank account or payment details.",
          "Payment and settlement-related information may be processed to facilitate delivery-based earnings, reconcile transactions and maintain financial records.",
        ],
      },
      {
        title: "2.4 Booking and Operational Information",
        body: ["Bookfleet may collect and process:"],
        list: [
          "Booking notifications and assignment information.",
          "Accepted and declined delivery assignments.",
          "Pickup and delivery locations.",
          "Pickup and delivery status.",
          "OTP verification and confirmation records.",
          "Delivery completion information.",
          "Customer-related delivery coordination information.",
          "Earnings and settlement records.",
          "Cash collection and payment transaction records.",
          "Relevant support requests, complaints and incident reports.",
        ],
      },
      {
        title: "2.5 Device and Technical Information",
        body: [
          "The Partner App may process technical and device-related information necessary for account access, application functionality, platform operations and troubleshooting, subject to the information actually made available through the application and its technical infrastructure.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Location Information and GPS",
    body: ["Location information is an important part of Bookfleet's delivery operations."],
    subsections: [
      {
        title: "3.1 When Location Is Processed",
        body: ["Bookfleet may access or process rider location information:"],
        list: [
          "While the rider is online and available on the Partner App.",
          "During active delivery assignments.",
          "When location information is reasonably necessary for booking coordination, delivery progress and operational functionality.",
        ],
      },
      {
        title: "3.2 Purpose of Location Processing",
        body: ["Location information may be used to:"],
        list: [
          "Identify available delivery partners.",
          "Facilitate suitable booking notifications.",
          "Coordinate pickup and drop-off activities.",
          "Support delivery progress and location updates.",
          "Provide relevant delivery information to customers.",
          "Support operational monitoring and incident investigation.",
        ],
      },
      {
        title: "3.3 Location Sharing with Customers",
        body: [
          "Where necessary for an assigned delivery, relevant rider location or delivery-progress information may be shared with the associated customer to facilitate delivery coordination.",
        ],
      },
      {
        title: "3.4 Location Permissions",
        body: [
          "The availability of location-based functionality may depend on device permissions, operating-system settings, network connectivity and the Partner App's supported functionality.",
          "This Policy does not represent that Bookfleet continuously tracks a rider when the rider is offline.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "How We Use Rider Information",
    body: ["Bookfleet may use rider personal information for the following purposes:"],
    list: [
      "Creating and managing rider accounts.",
      "Verifying identity and onboarding information.",
      "Assessing eligibility to participate on the platform.",
      "Providing access to the Partner App.",
      "Sending available delivery booking notifications.",
      "Recording booking acceptance and rejection.",
      "Coordinating pickup and delivery activities.",
      "Processing location-based platform functionality.",
      "Maintaining delivery and OTP confirmation records.",
      "Calculating and maintaining delivery-based earnings and settlements.",
      "Recording and reconciling cash collections and other transactions.",
      "Communicating important platform and service updates.",
      "Investigating complaints, disputes and operational incidents.",
      "Detecting fraud, misuse and security issues.",
      "Maintaining platform reliability and performance.",
      "Meeting applicable legal, regulatory and record-keeping obligations.",
    ],
    body2: [
      "Bookfleet processes rider information for legitimate platform, contractual, operational and legal purposes, subject to applicable data protection requirements.",
    ],
  },
  {
    id: 5,
    title: "Sharing Rider Information",
    body: ["Bookfleet does not treat rider personal information as information that may be freely disclosed or used for unrelated purposes."],
    subsections: [
      {
        title: "5.1 Sharing with Customers",
        body: ["For an assigned delivery, Bookfleet may share information reasonably necessary to coordinate the service, which may include:"],
        list: [
          "Rider name.",
          "Relevant contact details.",
          "Relevant vehicle or delivery details.",
          "Delivery progress information.",
          "Location information or estimated delivery information where supported by the platform.",
        ],
        note: "Bookfleet does not share all rider registration, identity or financial information with customers merely because a booking is assigned.",
      },
      {
        title: "5.2 Technology and Service Providers",
        body: ["Bookfleet may use external service providers and technology infrastructure necessary to operate its platform, including:"],
        list: [
          "Cloud and hosting infrastructure providers.",
          "Technology and application service providers.",
          "Payment and settlement service providers.",
          "Other operational service providers necessary to deliver platform functionality.",
        ],
        note: "Such providers may process information to the extent necessary for their respective services and subject to applicable legal and contractual requirements.",
      },
      {
        title: "5.3 Government and Law-Enforcement Authorities",
        body: [
          "Bookfleet may preserve or disclose relevant rider information to government authorities, law-enforcement agencies, courts or other competent bodies where required or authorised by applicable law or a valid legal process.",
        ],
      },
      {
        title: "5.4 Business Transfers",
        body: [
          "Where Bookfleet undergoes a merger, restructuring, acquisition or transfer of business or assets, relevant rider information may be transferred as permitted by applicable law and subject to appropriate safeguards.",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Earnings and Transaction Information",
    body: ["Bookfleet may process rider earnings and transaction information to:"],
    list: [
      "Calculate delivery-based earnings according to applicable platform rates.",
      "Maintain booking and delivery records.",
      "Record customer cash collections.",
      "Reconcile payments and settlements.",
      "Investigate transaction discrepancies.",
      "Maintain necessary financial and accounting records.",
    ],
    body2: ["Riders should report suspected errors or discrepancies through Bookfleet Support."],
  },
  {
    id: 7,
    title: "Rider Communications and Notifications",
    body: ["Bookfleet currently uses operational and service-related communications to support platform activities. These may include:"],
    list: [
      "Registration and verification updates.",
      "Delivery booking notifications.",
      "Pickup and delivery updates.",
      "Account-related notifications.",
      "Earnings and settlement information.",
      "Payment and transaction updates.",
      "Important service and platform announcements.",
      "Safety, compliance and policy-related communications.",
    ],
    body2: [
      "Bookfleet's current communication practice is limited to service-related and operational communications rather than promotional marketing messages.",
    ],
  },
  {
    id: 8,
    title: "Data Storage and Security",
    body: [
      "Rider information is stored and processed using a combination of cloud infrastructure and company-managed systems.",
      "Bookfleet relies on technical infrastructure and organisational processes to protect rider information against unauthorised access, misuse, alteration, disclosure or loss.",
      "Access to personal information should be restricted to authorised persons and service providers who require it for legitimate operational purposes.",
      "No electronic storage or transmission method can be guaranteed to be completely secure. Bookfleet therefore cannot promise absolute security.",
    ],
  },
  {
    id: 9,
    title: "Data Retention",
    body: ["Bookfleet retains rider personal information for as long as reasonably necessary for the purposes for which it was collected, including:"],
    list: [
      "Maintaining rider accounts.",
      "Completing and managing delivery assignments.",
      "Maintaining booking and delivery records.",
      "Processing earnings and settlements.",
      "Resolving complaints, disputes and support requests.",
      "Meeting statutory and regulatory obligations.",
      "Establishing, exercising or defending legal claims.",
    ],
    body2: [
      "Different categories of information may have different retention requirements.",
      "Information that is no longer necessary for its original purpose will be considered for deletion or appropriate disposal, subject to applicable legal obligations and legitimate retention requirements.",
    ],
  },
  {
    id: 10,
    title: "Rider Rights and Personal Information Requests",
    body: ["Subject to applicable law, riders may request:"],
    list: [
      "Information about the processing of their personal information.",
      "Correction or updating of inaccurate or incomplete information.",
      "Deletion of personal information, subject to applicable retention requirements.",
      "Clarification regarding the use of their information.",
      "Assistance with privacy-related complaints or concerns.",
    ],
    body2: [
      "Requests may be submitted through the Partner App where the relevant functionality is available or by contacting Bookfleet Support.",
      "Bookfleet may seek reasonable identity verification before processing a request.",
      "For additional information regarding deletion, riders should refer to the Bookfleet Rider Data Deletion Policy.",
    ],
  },
  {
    id: 11,
    title: "Data Breaches and Security Incidents",
    body: [
      "If Bookfleet becomes aware of a personal data breach or unauthorised access involving rider information, it will investigate the incident and take appropriate corrective and containment measures.",
      "Affected riders and relevant authorities will be notified where required by applicable law.",
      "The manner and timing of notifications will be governed by applicable legal requirements and the circumstances of the incident.",
    ],
  },
  {
    id: 12,
    title: "Rider Confidentiality Responsibilities",
    body: [
      "Riders may receive customer and operational information while providing delivery services.",
      "Riders must use such information only for legitimate delivery-related purposes.",
      "Riders must not:",
    ],
    list: [
      "Misuse customer contact information.",
      "Share customer or other rider information with unauthorised persons.",
      "Use personal information for unrelated marketing or solicitation.",
      "Disclose confidential platform information without lawful authority.",
      "Retain or misuse personal information beyond what is reasonably necessary for a legitimate purpose.",
    ],
    body2: [
      "These obligations should be read together with the Bookfleet Rider Agreement and applicable privacy requirements.",
    ],
  },
  {
    id: 13,
    title: "Third-Party Services and External Links",
    body: [
      "The Partner App may depend on external technology services and infrastructure.",
      "Third-party providers may have their own privacy policies and processing practices.",
      "Bookfleet does not control the independent privacy practices of third-party services operating outside its direct control.",
      "Where personal information is processed by service providers on Bookfleet's behalf, the applicable contractual and legal requirements will govern that processing.",
    ],
  },
  {
    id: 14,
    title: "Changes to This Policy",
    body: [
      "Bookfleet may update this Policy to reflect changes in its platform functionality, technology, operational practices or applicable legal requirements.",
      "The updated version will be published through the Bookfleet website or another appropriate communication channel, with a revised \"Last Updated\" date.",
      "Where required by law, additional notice or consent will be provided.",
    ],
  },
  {
    id: 15,
    title: "Privacy Complaints and Contact",
    body: [
      "For privacy-related questions, requests, corrections, deletion requests or complaints, riders may contact Bookfleet Support.",
      "Riders should provide sufficient information to identify their account and explain the nature of their request.",
    ],
  },
  {
    id: 16,
    title: "Governing Law",
    body: [
      "This Policy shall be interpreted in accordance with the laws of India and applicable data protection and privacy requirements.",
      "Any disputes shall be handled by competent courts or authorities in accordance with applicable law.",
    ],
  },
];

function RiderPrivacyPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border bg-muted/40 py-14">
          <div className="container-page">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                <Shield className="size-6 text-brand" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal — Riders</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Rider Privacy Policy</h1>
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
                This Rider Privacy Policy explains how Bookfleet collects, uses, stores, processes
                and shares personal information relating to individuals registered as delivery
                partners on the Bookfleet Partner App. Please read this Policy together with the
                Rider Agreement and Rider Terms &amp; Conditions.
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
                      <div className="space-y-2">
                        {sub.body?.map((p: string, i: number) => <p key={i}>{p}</p>)}
                        {sub.list && (
                          <ul className="ml-4 list-disc space-y-1 pl-2">
                            {sub.list.map((item: string, i: number) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        )}
                        {sub.note && <p className="pt-1 italic">{sub.note}</p>}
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
