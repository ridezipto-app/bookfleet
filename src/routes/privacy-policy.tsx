import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Shield } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Customer Privacy Policy | Bookfleet" },
      {
        name: "description",
        content:
          "Learn how Bookfleet (Zipto Hyperlogistics Private Limited) collects, uses, and protects your personal information.",
      },
      { property: "og:title", content: "Customer Privacy Policy | Bookfleet" },
    ],
  }),
  component: PrivacyPolicyPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "About Bookfleet",
    body: [
      "Bookfleet is a technology-driven logistics platform connecting individuals and businesses with delivery partners for on-demand goods movement, subject to service availability.",
      "Bookfleet facilitates delivery bookings and related technology services. It does not sell the goods being transported.",
    ],
    infoGrid: [
      { label: "Company", value: "ZIPTO HYPERLOGISTICS PRIVATE LIMITED" },
      { label: "Brand", value: "Bookfleet®" },
      { label: "Website", value: "https://bookfleet.in/" },
      { label: "Email", value: "support@bookfleet.in" },
      { label: "Phone", value: "+91 9090029996" },
    ],
  },
  {
    id: 2,
    title: "Personal Information We Collect",
    subsections: [
      {
        title: "2.1 Account and Registration Information",
        list: [
          "Name",
          "Mobile number",
          "Email address",
          "Account password",
          "Address",
          "Profile photograph, where provided",
        ],
      },
      {
        title: "2.2 Booking and Delivery Information",
        body: ["To facilitate a delivery, the Customer App may collect:"],
        list: [
          "Pickup location and address",
          "Sender's name and mobile number",
          "Drop-off location and address",
          "Receiver's name and mobile number",
          "Saved-location labels, such as Home, Shop, Office or Other",
          "Location information selected through the map or imported through a shared location link",
        ],
      },
      {
        title: "2.3 Location Information",
        body: [
          "The Customer App supports location selection through GPS-based current-location selection and manual address or map selection.",
          "Customer location information may be accessed or processed in connection with an active delivery to facilitate pickup, delivery coordination and related service updates.",
          "We do not represent that customer location is continuously tracked outside an active delivery.",
        ],
      },
      {
        title: "2.4 Payment and Transaction Information",
        body: [
          "Bookfleet facilitates online QR-based payments and cash payments made directly to delivery partners after successful delivery.",
          "Payment credentials and payment information are handled by the applicable payment gateway. Bookfleet does not store customers' payment credentials.",
          "We may process or maintain necessary booking amounts, payment status, transaction references and records relating to cash payments for operational and transaction-management purposes.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "How We Use Your Information",
    body: ["We use personal information for purposes connected with operating and providing Bookfleet services, including:"],
    list: [
      "Creating and managing customer accounts.",
      "Enabling customers to place delivery bookings.",
      "Identifying pickup and drop-off locations.",
      "Connecting customers with available delivery partners.",
      "Sharing necessary sender, receiver and delivery information with the assigned delivery partner.",
      "Coordinating pickup and delivery.",
      "Providing booking confirmations, status updates and service-related notifications.",
      "Facilitating payment processing and maintaining transaction records.",
      "Responding to customer questions, complaints and support requests.",
      "Investigating reported delivery, payment or account-related issues.",
      "Maintaining platform operations and improving service reliability.",
      "Meeting applicable legal, regulatory and record-keeping obligations.",
      "Detecting, investigating and addressing fraud, misuse, security incidents or unlawful activity.",
    ],
    body2: [
      "We do not use customer contact information for promotional marketing communications under our current notification practice. Communications are limited to service-related notifications.",
    ],
  },
  {
    id: 4,
    title: "Sharing of Personal Information",
    body: ["Bookfleet does not treat customer personal information as information that may be freely disclosed or used for unrelated purposes."],
    subsections: [
      {
        title: "4.1 Assigned Delivery Partners",
        body: ["Where necessary to complete a booking, we may share the following information with the delivery partner assigned to that booking:"],
        list: [
          "Sender's name and mobile number.",
          "Receiver's name and mobile number.",
          "Pickup location and address.",
          "Drop-off location and address.",
          "Other information reasonably necessary to perform the delivery.",
        ],
        note: "We do not share all customer account information with delivery partners merely because a booking is placed.",
      },
      {
        title: "4.2 Technology and Service Providers",
        body: ["Bookfleet may use external technology infrastructure, hosting, payment-processing and other service providers to operate its platform and deliver its services. Such providers may process information to the extent necessary for their respective services and subject to applicable contractual and legal requirements."],
      },
      {
        title: "4.3 Government and Law-Enforcement Authorities",
        body: ["We may disclose personal information to government authorities, law-enforcement agencies, courts or other competent bodies where disclosure is required or authorised by applicable law or a valid legal process."],
      },
      {
        title: "4.4 Business Transfers",
        body: ["If Bookfleet undergoes a merger, restructuring, acquisition or transfer of business or assets, relevant information may be transferred as permitted by applicable law, with appropriate safeguards.", "We do not authorise the sale of customer personal information for unrelated commercial purposes."],
      },
    ],
  },
  {
    id: 5,
    title: "Payment Information",
    body: [
      "Bookfleet currently supports online QR-based payment and cash payment directly to the delivery partner after successful delivery.",
      "For online payments, the applicable payment gateway handles payment credentials and payment processing.",
      "For cash payments, the delivery partner collects the applicable amount and records the payment status through the platform.",
      "Bookfleet may retain transaction-related information necessary to maintain booking records, reconcile payments, investigate payment disputes and comply with legal obligations.",
      "Customers should not share payment credentials, OTPs or banking passwords with anyone claiming to represent Bookfleet.",
    ],
  },
  {
    id: 6,
    title: "Location Permissions and GPS",
    body: [
      "The Customer App may request access to device location to help customers select pickup and drop-off locations.",
      "Customers may also enter or select addresses manually or use supported shared-location links.",
      "Location information may be processed during an active delivery to facilitate coordination and service updates.",
      "The availability of GPS-based functionality may depend on device settings, operating-system permissions, network connectivity and the functionality of the application.",
    ],
  },
  {
    id: 7,
    title: "Data Storage and Security",
    body: [
      "Customer information is stored and processed using a combination of cloud infrastructure and company-managed systems.",
      "Bookfleet relies on technical infrastructure and organisational processes to protect information against unauthorised access, misuse, alteration, disclosure or loss.",
      "Access to personal information should be restricted to authorised persons and service providers who require it for legitimate operational purposes.",
      "No digital platform or method of electronic storage or transmission can be guaranteed to be completely secure. We therefore cannot promise absolute security.",
    ],
  },
  {
    id: 8,
    title: "Data Retention",
    body: [
      "Bookfleet retains personal information for as long as reasonably necessary for the purposes for which it was collected, including:",
    ],
    list: [
      "Maintaining and administering customer accounts.",
      "Completing and managing bookings.",
      "Handling payment and transaction records.",
      "Resolving complaints, disputes and support requests.",
      "Meeting applicable statutory, regulatory and legal obligations.",
      "Establishing, exercising or defending legal claims.",
    ],
    body2: [
      "Information that is no longer required for its original purpose will be considered for deletion or appropriate disposal, subject to applicable legal retention obligations.",
      "Bookfleet does not specify a universal retention period for every category of information in this Policy. Different records may be subject to different operational and legal retention requirements.",
    ],
  },
  {
    id: 9,
    title: "Customer Rights and Requests",
    body: ["Subject to applicable law, customers may contact Bookfleet to:"],
    list: [
      "Request information about the processing of their personal information.",
      "Request correction or updating of inaccurate or incomplete information.",
      "Request deletion of personal information, subject to applicable legal retention requirements.",
      "Raise concerns or complaints about the handling of personal information.",
      "Exercise applicable rights relating to consent and personal data processing.",
    ],
    body2: [
      "Customers may request correction or updating through the Customer App, where the relevant functionality is available, or by contacting Bookfleet Support.",
      "Requests for deletion may be made through the dedicated account-deletion option in the Customer App, where available, or through Bookfleet Support. Deletion requests are subject to identity verification, active-booking completion requirements and applicable legal retention obligations.",
      "For additional details, please refer to the Data Deletion Policy and Delete Account page.",
    ],
  },
  {
    id: 10,
    title: "Children and Individuals Below 18 Years",
    body: [
      "Individuals below 18 years of age may use or register for Bookfleet only with the consent of a parent or legal guardian, subject to applicable law.",
      "Where legally required, Bookfleet must obtain and verify the necessary parental or legal guardian consent before processing a child's personal information.",
      "Parents or legal guardians may contact Bookfleet Support regarding a child's personal information or applicable privacy requests.",
      "The actual age-verification and parental-consent process must comply with applicable legal requirements.",
    ],
  },
  {
    id: 11,
    title: "Cookies and Tracking Technologies",
    body: [
      "Bookfleet's current stated website practice is that it does not use cookies or tracking technologies.",
      "This statement is subject to technical verification of the live website, application, embedded services and third-party scripts. Any future use of cookies or similar technologies will be addressed through appropriate disclosures and permissions where required by law.",
    ],
  },
  {
    id: 12,
    title: "Data Breaches and Security Incidents",
    body: [
      "If Bookfleet becomes aware of a personal data breach or unauthorised access involving customer information, it will investigate the incident and take appropriate corrective and containment measures.",
      "Bookfleet will notify affected customers and relevant authorities where required by applicable law.",
      "The manner and timing of any notification will be governed by applicable legal requirements and the circumstances of the incident.",
    ],
  },
  {
    id: 13,
    title: "Legal and Regulatory Disclosures",
    body: ["Bookfleet may process, preserve or disclose personal information where reasonably necessary to:"],
    list: [
      "Comply with applicable laws, regulations, court orders or lawful directions.",
      "Respond to lawful requests from competent government or law-enforcement authorities.",
      "Investigate suspected fraud, unlawful activity or misuse of the platform.",
      "Protect the rights, property, safety and security of Bookfleet, its customers, delivery partners or other persons.",
    ],
  },
  {
    id: 14,
    title: "Third-Party Services and External Links",
    body: [
      "The Bookfleet platform may depend on external services or contain links to third-party websites or applications.",
      "Those third parties may have their own privacy policies and practices. Bookfleet does not control the independent privacy practices of external websites or services.",
      "Customers should review the applicable privacy policies before providing information directly to third-party services.",
    ],
  },
  {
    id: 15,
    title: "Changes to This Policy",
    body: [
      "Bookfleet may revise this Policy to reflect changes in its services, technology, business practices or applicable legal requirements.",
      "The revised version will be published on the Bookfleet website with an updated \"Last Updated\" date.",
      "Where required by law, Bookfleet will provide additional notice or seek consent before implementing relevant changes.",
    ],
  },
  {
    id: 16,
    title: "Contact and Privacy Complaints",
    body: [
      "For privacy-related questions, requests, corrections, deletion requests or complaints, customers may contact Bookfleet Support.",
      "Please provide sufficient information to help us identify your account and understand your request. We may seek reasonable verification before acting on a request.",
    ],
  },
  {
    id: 17,
    title: "Governing Law",
    body: [
      "This Policy shall be interpreted in accordance with the laws of India, including applicable data protection and privacy laws.",
      "Any disputes shall be dealt with by the competent courts or authorities in accordance with applicable law.",
    ],
  },
];

function PrivacyPolicyPage() {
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
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Customer Privacy Policy</h1>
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
                This Customer Privacy Policy explains how ZIPTO HYPERLOGISTICS PRIVATE LIMITED,
                operating under the brand name Bookfleet®, collects, uses, stores, processes and
                shares personal information when individuals access or use the Bookfleet website,
                Customer App and related services.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                By using Bookfleet, you acknowledge that you have read this Policy. Where applicable
                law requires consent for processing, we will seek that consent in the prescribed manner.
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
                  {(section as any).infoGrid && (
                    <dl className="mt-3 divide-y divide-border rounded-xl border border-border">
                      {(section as any).infoGrid.map(({ label, value }: { label: string; value: string }) => (
                        <div key={label} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-6">
                          <dt className="w-28 shrink-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</dt>
                          <dd className="text-sm font-medium text-foreground">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {(section as any).subsections?.map((sub: any, si: number) => (
                    <div key={si} className="pt-2">
                      <h3 className="mb-2 text-sm font-bold text-foreground">{sub.title}</h3>
                      <div className="space-y-2">
                        {sub.body?.map((p: string, i: number) => <p key={i}>{p}</p>)}
                        {sub.list && (
                          <ul className="ml-4 list-disc space-y-1.5 pl-2">
                            {sub.list.map((item: string, i: number) => <li key={i}>{item}</li>)}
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
