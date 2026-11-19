import { createFileRoute } from "@tanstack/react-router";
import { FileText, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Bookfleet" },
      {
        name: "description",
        content:
          "Customer Terms & Conditions for Bookfleet (Zipto Hyperlogistics Private Limited). Understand your rights and responsibilities when using our delivery platform.",
      },
      { property: "og:title", content: "Terms & Conditions | Bookfleet" },
    ],
  }),
  component: TermsPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction and Acceptance",
    body: [
      "Welcome to Bookfleet.",
      "Bookfleet is the public-facing brand of ZIPTO HYPERLOGISTICS PRIVATE LIMITED (hereinafter referred to as \"Bookfleet\", \"Company\", \"we\", \"us\" or \"our\").",
      "These Customer Terms & Conditions (\"Terms\") govern your access to and use of the Bookfleet website, Customer Application and related technology-enabled logistics services.",
      "By registering an account, accessing the platform, placing a booking or otherwise using Bookfleet's services, you acknowledge that you have read and understood these Terms and agree to be bound by them.",
      "If you do not agree with these Terms, you should discontinue using the platform.",
      "These Terms should be read together with Bookfleet's other applicable policies, including its Privacy Policy, Cancellation & Refund Policy, Prohibited Items Policy and Data Deletion Policy.",
    ],
  },
  {
    id: 2,
    title: "Definitions",
    body: [
      "For the purpose of these Terms, unless the context requires otherwise:",
    ],
    list: [
      '"Platform" means the Bookfleet website, Customer Application, Partner Application, administrative technology systems and associated digital services.',
      '"Customer" or "User" means an individual or authorised representative of a business using Bookfleet to request goods transportation or delivery services.',
      '"Delivery Partner" or "Rider" means an individual delivery service provider who receives and may accept delivery requests through the Bookfleet platform.',
      '"Booking" means a delivery request submitted by a Customer through the platform.',
      '"Pickup Location" means the location specified by the Customer from which the goods are to be collected.',
      '"Delivery Location" means the destination specified by the Customer for delivery of the goods.',
      '"Goods" or "Consignment" means the items submitted by the Customer for transportation through Bookfleet, subject to applicable restrictions.',
      '"Booking Price" means the price displayed through the application and accepted by the Customer for a particular booking.',
      '"OTP" means the one-time password or verification code used for confirming applicable pickup or delivery stages.',
      '"Recipient" means the person designated by the Customer to receive the goods at the Delivery Location.',
    ],
  },
  {
    id: 3,
    title: "Nature and Scope of Bookfleet's Services",
    body: [
      "Bookfleet operates a technology-driven logistics platform connecting individuals and businesses with delivery partners for on-demand goods movement.",
      "The platform facilitates delivery requests between specified pickup and delivery locations, subject to service availability and operational coverage.",
      "Bookfleet provides the technology platform and associated coordination facilities for booking, delivery partner notifications, acceptance, tracking and delivery-related updates.",
      "Bookfleet does not sell the goods being transported and is not the seller or manufacturer of the Customer's goods merely because a booking is placed through the platform.",
      "The services available for a particular booking depend on the locations, goods, delivery requirements and operational availability shown through the application.",
      "A booking request does not guarantee that a delivery partner will accept it.",
    ],
  },
  {
    id: 4,
    title: "Customer Account and Information",
    body: [
      "Customers must provide accurate and complete information while registering, accessing the platform or placing a booking.",
      "Customers are responsible for maintaining the accuracy of their: name and contact details, pickup and delivery addresses, recipient information, booking and goods-related information, and other details requested through the application.",
      "Customers must take reasonable care to protect their account credentials and must not knowingly permit unauthorised use of their accounts.",
      "Customers should promptly notify Bookfleet if they become aware of suspected unauthorised access or misuse of their accounts.",
      "Customers must not create bookings using false identities, misleading information or another person's information without appropriate authority.",
    ],
  },
  {
    id: 5,
    title: "Booking Process and Acceptance",
    body: [
      "A Customer may create a booking by submitting the required pickup, delivery and other requested information through the Customer Application.",
      "Once submitted, the booking is created on the platform and available delivery partners may receive booking notifications.",
      "A delivery partner may accept the booking through the Partner Application.",
      "A booking is treated as accepted when a delivery partner accepts it through the platform and the corresponding acceptance is communicated to the Customer.",
      "Submission of a booking does not guarantee immediate acceptance or the availability of a delivery partner.",
      "Where no delivery partner accepts a booking at the offered price, the Customer may be presented with suggested higher-price options. The Customer may choose to select one of the higher-price options, wait for a delivery partner to accept at the existing offer, or cancel the booking subject to the applicable cancellation rules.",
      "Any revised price selected by the Customer becomes the updated offer for that booking. Acceptance remains subject to a delivery partner accepting the booking.",
      "Bookfleet does not guarantee that changing the offered price will result in acceptance.",
    ],
  },
  {
    id: 6,
    title: "Booking Price and Pricing",
    body: [
      "The Customer Application displays the total booking price before the Customer confirms a booking.",
      "Where higher-price options are offered because no delivery partner has accepted the existing offer, the Customer may select from the options displayed in the application.",
      "The Customer is responsible for reviewing the displayed booking price before confirming the booking.",
      "The price applicable to a booking is the price accepted by the Customer through the application, subject to any separately disclosed applicable charges.",
      "Customers should review the relevant booking details and price information before proceeding.",
      "No additional fee, surcharge or charge should be treated as applicable unless it is supported by the applicable booking terms, platform disclosure or published policy.",
    ],
  },
  {
    id: 7,
    title: "Delivery Partner Acceptance and Tracking",
    body: [
      "Following acceptance of a booking, the Customer may receive: booking acceptance notification, delivery partner details, live delivery partner location, and estimated arrival time (ETA).",
      "When the delivery partner reaches the Pickup Location, the Customer may receive an arrival notification.",
      "After the goods have been collected, the Customer may receive: pickup confirmation notification, live delivery partner location, delivery progress updates, and estimated delivery time.",
      "Live tracking and estimated times are provided subject to device permissions, GPS accuracy, connectivity and platform availability.",
      "Estimated arrival and delivery times are estimates and should not be understood as unconditional guarantees.",
    ],
  },
  {
    id: 8,
    title: "Pickup and Handover of Goods",
    body: [
      "The Customer must ensure that the goods are properly packed and ready before the delivery partner arrives.",
      "The Customer is entirely responsible for packaging the goods safely and appropriately before pickup.",
      "The Customer must provide accurate pickup details and ensure that the delivery partner can reasonably access the specified location.",
      "When the delivery partner reaches the Pickup Location: an arrival notification may be provided, the delivery partner may contact the Customer, the goods are handed over for transportation, and pickup confirmation is completed through the applicable OTP and application confirmation process.",
      "The Customer must cooperate with the pickup confirmation process and must not knowingly provide incorrect confirmation information.",
      "Customers should not hand over prohibited goods or goods that materially differ from the information provided during booking.",
    ],
  },
  {
    id: 9,
    title: "Delivery and Completion",
    body: [
      "After collection, the delivery partner proceeds towards the Delivery Location.",
      "At the destination: the delivery partner reaches the specified location and contacts the recipient, the Customer receives an arrival notification, the recipient provides the applicable OTP to confirm delivery, and delivery completion is recorded through the application.",
      "Customers are responsible for ensuring that the intended recipient is available and able to receive the goods.",
      "Customers should share delivery verification codes only as required for the authorised delivery process.",
      "The Customer should promptly report any suspected incorrect delivery, missing goods or other delivery-related concern through Bookfleet's available support channels.",
    ],
  },
  {
    id: 10,
    title: "Recipient Unavailable or Refuses Delivery",
    body: [
      "If the recipient is unavailable or refuses to accept the goods at the Delivery Location, the delivery partner will contact the Customer and seek further instructions.",
      "If delivery remains unsuccessful, the delivery partner returns the goods to the original Pickup Location.",
      "The return in this specific situation is included in the original booking price. No additional return charge applies.",
      "The original booking amount remains payable by the Customer.",
      "No refund is provided solely because delivery could not be completed due to recipient unavailability or refusal.",
      "This provision applies to the specific failed-delivery circumstances described in this section. Other cancellation, payment or service-failure situations are governed by their applicable terms and policies.",
    ],
  },
  {
    id: 11,
    title: "Payment Terms",
    body: [
      "Bookfleet supports the following payment methods: Online payment and Cash on Delivery (COD).",
      "For online-payment bookings, payment is due after successful delivery.",
      "For COD bookings, the Customer pays when the delivery partner marks the delivery as completed in the application.",
      "Where an online payment fails after delivery, the Customer may retry the online payment, pay through COD or another authorised method, or Bookfleet Support may contact the Customer to resolve the outstanding payment.",
      "Customers remain responsible for legitimate outstanding booking amounts.",
      "If a Customer believes that the same booking amount has been charged more than once, they should contact Bookfleet Support and request a review. Bookfleet will investigate and coordinate with the relevant payment service provider. Any refund found due will be handled subject to verification and applicable payment-provider processes.",
    ],
  },
  {
    id: 12,
    title: "Cancellation of Bookings",
    body: [
      "Customers may cancel a booking directly through the Customer Application, subject to the cancellation stages described below.",
      "A Customer may cancel a booking before the delivery partner reaches the Pickup Location without a cancellation charge.",
      "Where a Customer cancels after the delivery partner has reached the Pickup Location, a cancellation charge applies. The application automatically calculates the applicable charge using operational factors.",
      "Under the currently stated operational process, the charge is applied after cancellation rather than being displayed before the Customer confirms cancellation.",
      "A Customer cannot cancel a booking after the delivery partner has collected the goods.",
      "Nothing in these Terms removes any statutory rights, consumer remedies or legal remedies available to a Customer under applicable law.",
      "Customers should also refer to the separate Bookfleet Cancellation & Refund Policy.",
    ],
  },
  {
    id: 13,
    title: "Customer Responsibilities",
    body: ["Customers agree to:"],
    list: [
      "Provide accurate and complete booking information.",
      "Provide correct pickup and delivery addresses.",
      "Ensure that the goods are properly packed before pickup.",
      "Ensure that the goods are lawful and permitted for transportation.",
      "Provide accurate contact details for the Customer and recipient.",
      "Ensure reasonable availability for pickup and delivery coordination.",
      "Pay applicable booking charges and outstanding amounts.",
      "Follow applicable OTP and confirmation procedures.",
      "Cooperate with delivery partners and Bookfleet Support.",
      "Use the platform in accordance with these Terms and applicable law.",
    ],
    body2: ["Customers must not:"],
    list2: [
      "Submit fraudulent or deliberately misleading bookings.",
      "Use Bookfleet to transport prohibited goods.",
      "Interfere with delivery operations.",
      "Misuse another person's account or personal information.",
      "Threaten, harass or abuse delivery partners or support personnel.",
      "Use the platform for unlawful purposes.",
    ],
  },
  {
    id: 14,
    title: "Prohibited and Restricted Goods",
    body: [
      "Customers must not use Bookfleet to transport goods prohibited by applicable law or by Bookfleet's Prohibited Items Policy.",
      "Restricted goods may be accepted only where permitted by law and where Bookfleet expressly allows the relevant service.",
      "Customers are responsible for accurately disclosing the nature of the goods being submitted for transportation.",
      "Bookfleet may refuse or restrict bookings involving prohibited, unlawful or suspicious goods, subject to applicable law.",
      "The separate Bookfleet Prohibited Items Policy forms part of the applicable platform policies and should be read together with these Terms.",
    ],
  },
  {
    id: 15,
    title: "Loss, Damage and Delivery Complaints",
    body: [
      "Customers may report goods-related loss, damage or delivery complaints through Bookfleet's available support channels.",
      "Bookfleet will investigate reported complaints and determine responsibility based on the circumstances, available information and applicable law.",
      "The investigation may consider relevant booking information, pickup and delivery records, communications, available tracking information and other relevant evidence.",
      "The outcome of an investigation will depend on the facts of the particular incident.",
      "Bookfleet does not currently represent that insurance or declared-value protection is included with its delivery services.",
      "Nothing in these Terms excludes or restricts liability, statutory consumer rights or other remedies that cannot lawfully be excluded under applicable Indian law.",
    ],
  },
  {
    id: 16,
    title: "Location and GPS Services",
    body: [
      "Bookfleet may use location information to facilitate address selection, pickup, delivery and tracking.",
      "Delivery partner location may be processed while the delivery partner is online and during active deliveries.",
      "Customer location permissions may support address selection and booking functionality.",
      "Location accuracy and tracking availability may be affected by device settings, GPS signals, network connectivity and technical limitations.",
      "The collection, use, processing and handling of personal information are further governed by the Bookfleet Privacy Policy.",
    ],
  },
  {
    id: 17,
    title: "Platform Availability",
    body: [
      "Bookfleet seeks to maintain the availability and functionality of its technology platform.",
      "However, uninterrupted or error-free availability cannot be guaranteed.",
      "Platform services may be affected by technical maintenance, network interruptions, GPS limitations, device compatibility, delivery partner availability and other operational circumstances.",
      "Bookfleet may update or modify platform functionality where reasonably necessary for operational, technical, security or legal reasons, subject to applicable law.",
    ],
  },
  {
    id: 18,
    title: "Account Restriction and Misuse",
    body: [
      "Bookfleet may review suspected fraudulent, abusive, unlawful or otherwise improper platform activity.",
      "Where reasonably necessary and permitted by applicable law, Bookfleet may restrict, suspend or terminate access to an account or booking for violations of these Terms or misuse of the platform.",
      "Bookfleet may take appropriate action where platform activity creates a material risk to Customers, delivery partners, other users or the Company's operations.",
      "Any such action will remain subject to applicable legal requirements and any mandatory procedural rights.",
    ],
  },
  {
    id: 19,
    title: "Privacy and Data Protection",
    body: [
      "The use of Bookfleet's services involves the processing of certain information, including account, contact, booking and location-related information.",
      "The processing of such information is governed by the Bookfleet Privacy Policy and applicable data-protection laws.",
      "Customers should review the Privacy Policy to understand the relevant data practices and their available rights.",
      "Requests relating to personal information or account deletion may be made through the applicable Bookfleet privacy and data-deletion procedures.",
    ],
  },
  {
    id: 20,
    title: "Third-Party Service Providers",
    body: [
      "Certain functions associated with the platform, including payment processing and communication services, may involve third-party service providers.",
      "Such providers may operate under their own applicable terms, conditions and privacy practices.",
      "Bookfleet will handle its relationship with third-party providers in accordance with applicable legal requirements.",
      "Customers may be required to comply with applicable third-party payment or service-provider procedures when using the relevant functionality.",
    ],
  },
  {
    id: 21,
    title: "Communications and Notifications",
    body: [
      "Customers may receive communications relating to account activity, booking creation, delivery partner acceptance, arrival, pickup, tracking, delivery completion and payment matters.",
      "Customers should maintain accurate contact information to receive relevant service communications.",
      "Customers may contact Bookfleet through its available official support channels for assistance, complaints or service-related queries.",
    ],
  },
  {
    id: 22,
    title: "Changes to These Terms",
    body: [
      "Bookfleet may revise these Terms to reflect changes in its services, platform functionality, operations or applicable law.",
      "Revised Terms will be published through the website or application with an updated revision date.",
      "Where required by applicable law, Bookfleet will provide appropriate notice or obtain the necessary consent for material changes.",
      "Customers should periodically review the latest published version of these Terms.",
    ],
  },
  {
    id: 23,
    title: "Governing Law and Jurisdiction",
    body: [
      "These Terms are governed by and interpreted in accordance with the laws of India.",
      "Any dispute arising in connection with these Terms will be dealt with by the courts or other competent authorities having jurisdiction in accordance with applicable Indian law.",
      "Nothing in this section limits any mandatory statutory consumer rights or remedies available to Customers.",
    ],
  },
  {
    id: 24,
    title: "Customer Support and Contact Information",
    body: [
      "For assistance, complaints, booking-related queries, payment concerns or other service-related matters, Customers may contact Bookfleet through its available official support channels.",
    ],
  },
];

function TermsPage() {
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
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Customer Terms & Conditions</h1>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              Document Version: 1.0 &bull; Legal Entity: ZIPTO HYPERLOGISTICS PRIVATE LIMITED &bull;
              Website:{" "}
              <span className="font-medium text-foreground">bookfleet.in</span>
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
                By using the Bookfleet platform, you agree to be bound by these Customer Terms &
                Conditions. Please read them carefully before placing a booking or accessing any
                Bookfleet services.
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
                  {section.body.map((para, i) => (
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
                  {(section as any).list2 && (
                    <ul className="ml-4 list-disc space-y-1.5 pl-2">
                      {(section as any).list2.map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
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
                  <span className="font-semibold text-foreground">Legal Entity:</span> ZIPTO
                  HYPERLOGISTICS PRIVATE LIMITED
                </p>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-brand" />
                  <a
                    href="mailto:support@bookfleet.in"
                    className="text-brand underline-offset-2 hover:underline"
                  >
                    support@bookfleet.in
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-brand" />
                  <a
                    href="tel:+919090029996"
                    className="text-brand underline-offset-2 hover:underline"
                  >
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
              Bookfleet® — Move Anything. Anytime.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
