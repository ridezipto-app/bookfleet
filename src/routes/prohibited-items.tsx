import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/prohibited-items")({
  head: () => ({
    meta: [
      { title: "Prohibited Items Policy | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet Prohibited Items Policy — learn which goods cannot be transported through the platform and customer responsibilities when placing delivery bookings.",
      },
      { property: "og:title", content: "Prohibited Items Policy | Bookfleet" },
    ],
  }),
  component: ProhibitedItemsPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction",
    body: [
      "This Prohibited Items Policy explains which goods cannot be transported through Bookfleet and the responsibilities of customers when placing delivery bookings.",
      "Bookfleet is a technology-driven logistics platform operated by ZIPTO HYPERLOGISTICS PRIVATE LIMITED (\"Bookfleet\", \"we\", \"us\" or \"our\").",
      "Bookfleet connects individuals and businesses with delivery partners for goods movement, subject to service availability, applicable laws and platform requirements.",
      "This Policy applies to all customers using the Bookfleet website, Customer App and related delivery services.",
    ],
  },
  {
    id: 2,
    title: "General Prohibition",
    body: ["Customers must not book, offer, hand over, transport or attempt to transport any goods through Bookfleet that:"],
    list: [
      "Are prohibited under applicable Indian laws or regulations.",
      "Are dangerous, hazardous or likely to cause injury, damage or harm.",
      "Require licences, permits, authorisations or specialised handling that are not available through Bookfleet.",
      "Are restricted or prohibited under this Policy.",
      "May endanger delivery partners, customers, recipients, the public or property.",
      "Are otherwise unsuitable for transportation through Bookfleet's available delivery services.",
    ],
    body2: [
      "Bookfleet reserves the right to refuse or discontinue any booking that violates this Policy or creates a safety, legal or operational concern.",
    ],
  },
  {
    id: 3,
    title: "Categories of Prohibited Items",
    body: ["The following categories are prohibited from transportation through Bookfleet."],
    subsections: [
      {
        title: "3.1 Weapons and Ammunition",
        list: [
          "Firearms and guns.",
          "Ammunition and cartridges.",
          "Explosives and explosive devices.",
          "Bombs and detonators.",
          "Illegal weapons and prohibited weapon components.",
          "Other weapons or weapon-related items prohibited under applicable law.",
        ],
      },
      {
        title: "3.2 Narcotics and Illegal Drugs",
        list: [
          "Narcotic drugs and psychotropic substances prohibited under applicable law.",
          "Illegal recreational drugs.",
          "Controlled substances being transported without the legally required authorisation.",
          "Drug-related contraband and prohibited substances.",
        ],
      },
      {
        title: "3.3 Explosives, Flammable and Hazardous Materials",
        list: [
          "Explosives and explosive substances.",
          "Fireworks and other prohibited explosive materials.",
          "Highly flammable substances or materials.",
          "Toxic, poisonous or corrosive chemicals.",
          "Radioactive materials.",
          "Hazardous biological or infectious substances.",
          "Other dangerous goods requiring specialised transport, handling or safety arrangements not supported by Bookfleet.",
        ],
      },
      {
        title: "3.4 Stolen, Counterfeit and Illegal Goods",
        list: [
          "Stolen goods or property.",
          "Counterfeit products and counterfeit branded merchandise.",
          "Goods obtained through unlawful activities.",
          "Smuggled goods and prohibited contraband.",
          "Goods whose possession, sale or transportation violates applicable law.",
        ],
      },
      {
        title: "3.5 Human Remains and Live Animals",
        list: [
          "Human remains, body parts and human biological remains.",
          "Live animals and birds.",
          "Other biological materials prohibited by law or unsuitable for the available delivery service.",
        ],
      },
      {
        title: "3.6 Other Prohibited or Restricted Goods",
        body: [
          "Any other item that is unlawful, dangerous, hazardous, restricted or prohibited by applicable laws, government directions or Bookfleet's reasonable safety and operational requirements is prohibited.",
          "The above categories are not intended to limit the application of any other applicable legal prohibition.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Medicines, Groceries and Everyday Goods",
    body: [
      "Bookfleet may facilitate the transportation of lawful everyday goods, including groceries, household items and medicines, subject to applicable laws, packaging requirements, safety considerations and service availability.",
      "However:",
    ],
    list: [
      "Medicines requiring a prescription or special authorisation must comply with applicable legal requirements.",
      "Controlled or restricted medicines cannot be transported without the legally required permissions.",
      "Goods requiring temperature-controlled or specialised handling may not be accepted unless the relevant service is expressly available.",
      "Perishable goods must be appropriately packaged and suitable for the requested delivery.",
      "Any goods that are unsafe, unlawful or unsuitable for the available delivery service may be refused.",
    ],
    body2: [
      "The acceptance of a general category of goods does not mean that every item within that category is automatically permitted.",
    ],
  },
  {
    id: 5,
    title: "Customer Responsibility and Declaration of Goods",
    body: ["The customer placing a booking is responsible for:"],
    list: [
      "Accurately declaring the goods being sent.",
      "Ensuring that the goods are lawful to possess and transport.",
      "Ensuring that any required licence, prescription, permit or authorisation is available.",
      "Providing accurate information about the nature of the goods.",
      "Packaging the goods appropriately and safely.",
      "Ensuring that the goods do not contain prohibited or undeclared items.",
      "Providing relevant instructions necessary for safe and lawful delivery.",
    ],
    body2: [
      "Customers must not misrepresent, conceal or provide misleading information about the contents of a package.",
      "A customer must not use Bookfleet to transport goods on behalf of another person where the customer knows, or has reasonable grounds to suspect, that the goods are prohibited or unlawful.",
    ],
  },
  {
    id: 6,
    title: "Bookfleet's Right to Refuse or Cancel Deliveries",
    body: ["Bookfleet may refuse, suspend or cancel a booking where:"],
    list: [
      "The declared goods are prohibited under this Policy.",
      "Information provided by the customer indicates a legal or safety concern.",
      "The goods are suspected of being prohibited or unlawfully transported.",
      "The goods require handling, authorisation or transportation arrangements that Bookfleet does not support.",
      "Continuing the delivery may expose a customer, delivery partner or other person to legal, physical or operational risk.",
    ],
    body2: [
      "The action taken will depend on the circumstances, the available information and applicable legal requirements.",
    ],
  },
  {
    id: 7,
    title: "Discovery of Prohibited Items",
    body: ["If prohibited goods are discovered or reasonably suspected during the booking or delivery process, Bookfleet may:"],
    list: [
      "Refuse to accept or continue the delivery.",
      "Suspend or cancel the relevant booking.",
      "Investigate the reported or suspected violation.",
      "Restrict the relevant account or take further platform action where justified.",
      "Preserve relevant booking and transaction information where legally permitted or required.",
      "Notify or cooperate with competent authorities where legally required or authorised.",
    ],
    body2: [
      "Bookfleet may take appropriate action to protect delivery partners, customers, the public and property.",
      "Nothing in this Policy requires a delivery partner to handle or transport an item they reasonably believe is dangerous or unlawful.",
    ],
  },
  {
    id: 8,
    title: "Customer Account Restrictions",
    body: [
      "Customers who violate this Policy may be subject to appropriate action, depending on the nature and seriousness of the violation.",
      "Such action may include:",
    ],
    list: [
      "Warning or restriction of the relevant account.",
      "Temporary suspension of access to Bookfleet.",
      "Cancellation of the relevant booking.",
      "Permanent account suspension or termination in serious or repeated cases.",
      "Reporting or cooperation with competent authorities where legally required or authorised.",
    ],
    body2: [
      "Any account-related action will be subject to applicable law and relevant platform terms.",
    ],
  },
  {
    id: 9,
    title: "Payments, Cancellation Charges and Refunds",
    body: [
      "If a booking is refused, suspended or cancelled because of prohibited goods, any applicable payment, cancellation charge or refund will be handled in accordance with:",
    ],
    list: [
      "The Bookfleet Cancellation & Refund Policy.",
      "The stage at which the booking or delivery was cancelled.",
      "The applicable booking and payment records.",
      "Applicable laws and regulatory requirements.",
    ],
    body2: [
      "A customer must not assume that a full refund will automatically be issued where a booking is cancelled because of a violation of this Policy.",
      "Any applicable charge or refund will be assessed under the relevant policy and circumstances.",
    ],
  },
  {
    id: 10,
    title: "Cooperation with Government and Law-Enforcement Authorities",
    body: [
      "Bookfleet may cooperate with competent government authorities, law-enforcement agencies, courts and regulatory bodies in relation to suspected unlawful transportation or prohibited goods.",
      "Relevant information may be preserved or disclosed where required or authorised by applicable law or a valid legal process.",
      "Bookfleet may take appropriate steps to support lawful investigations while protecting information in accordance with applicable privacy and data protection requirements.",
    ],
  },
  {
    id: 11,
    title: "No Guarantee of Acceptance",
    body: [
      "The availability of a delivery option in the Bookfleet Customer App does not guarantee that every type of item will be accepted for transportation.",
      "Bookfleet may refuse goods that are unlawful, unsafe, restricted or unsuitable for its available delivery services, even where the customer has successfully created a booking.",
      "Customers remain responsible for ensuring that their goods comply with this Policy before placing a booking.",
    ],
  },
  {
    id: 12,
    title: "Relationship with Other Bookfleet Policies",
    body: ["This Policy should be read together with the following Bookfleet policies:"],
    list: [
      "Customer Terms & Conditions.",
      "Customer Privacy Policy.",
      "Cancellation & Refund Policy.",
      "Other applicable customer and delivery-related policies.",
    ],
    body2: [
      "Where a prohibited-goods issue also involves cancellation, payment, personal information or account restrictions, the relevant Bookfleet policy will apply alongside this Policy, subject to applicable law.",
    ],
  },
  {
    id: 13,
    title: "Changes to This Policy",
    body: [
      "Bookfleet may revise this Policy to reflect changes in applicable laws, safety requirements, delivery services or operational practices.",
      "Any updated version will be published on the Bookfleet website with a revised \"Last Updated\" date.",
      "Customers are encouraged to review this Policy periodically.",
    ],
  },
  {
    id: 14,
    title: "Contact and Support",
    body: [
      "For questions or clarification regarding prohibited goods, customers may contact Bookfleet Support.",
      "Customers should provide relevant booking details when contacting Support.",
    ],
  },
  {
    id: 15,
    title: "Governing Law",
    body: [
      "This Policy shall be governed by and interpreted in accordance with the laws of India and applicable rules and regulations.",
      "Any disputes shall be handled by competent courts or authorities in accordance with applicable law.",
    ],
  },
];

function ProhibitedItemsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border bg-muted/40 py-14">
          <div className="container-page">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-red-500/10 ring-1 ring-red-500/20">
                <ShieldAlert className="size-6 text-red-500" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Prohibited Items Policy</h1>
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

            {/* Warning banner */}
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
              <p className="text-sm font-semibold text-foreground">Important Notice</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Customers must not use Bookfleet to transport prohibited, dangerous, hazardous or
                unlawful goods. Violations may result in booking cancellation, account suspension
                and cooperation with law-enforcement authorities.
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
