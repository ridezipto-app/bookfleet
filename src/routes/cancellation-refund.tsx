import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/cancellation-refund")({
  head: () => ({
    meta: [
      { title: "Cancellation & Refund Policy | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet Cancellation & Refund Policy — understand the rules for booking cancellations, payment obligations, failed transactions and refunds.",
      },
      { property: "og:title", content: "Cancellation & Refund Policy | Bookfleet" },
    ],
  }),
  component: CancellationRefundPage,
});

const SECTIONS = [
  {
    id: 1,
    title: "Introduction",
    body: [
      "This Cancellation & Refund Policy explains the rules governing booking cancellations, payment obligations, failed transactions and refunds when using Bookfleet's website and Customer Application.",
      "Bookfleet is the public-facing brand of ZIPTO HYPERLOGISTICS PRIVATE LIMITED.",
      "This Policy applies to customers using Bookfleet's technology-driven goods transportation and delivery services.",
      "Customers should read this Policy together with the Bookfleet Customer Terms & Conditions and other applicable platform policies.",
    ],
  },
  {
    id: 2,
    title: "Payment Model",
    body: [
      "Bookfleet follows a post-delivery payment process under which customers pay the displayed booking amount after successful delivery.",
      "Customers are not required to make an advance payment under the currently confirmed booking workflow.",
      "Bookfleet supports the following payment methods: Online payment and Cash on Delivery (COD).",
      "After successful delivery, the Customer Application displays the final booking amount and payment screen, including the QR-scanning facility for online payment. The customer can scan the displayed QR code and complete payment through the available online payment process.",
      "Alternatively, the customer may pay the displayed amount in cash directly to the delivery partner. The delivery partner collects the cash and records the relevant payment and delivery completion in the Partner Application.",
      "Customers must pay the final booking amount displayed through the application. They should not be required to pay an arbitrary additional amount outside the applicable booking charges.",
    ],
  },
  {
    id: 3,
    title: "Booking Cancellation",
    body: [
      "Customers may cancel their bookings directly through the Bookfleet Customer Application, subject to the applicable booking stage.",
      "The cancellation rules depend on whether the delivery partner has reached the Pickup Location.",
      "Cancellation Before Rider Arrival: Customers may cancel their booking before the delivery partner reaches the Pickup Location without a cancellation charge.",
      "Under the confirmed post-delivery payment workflow, ordinary cancellation before delivery does not ordinarily involve a booking payment refund because the booking amount has not yet been collected.",
      "Cancellation After Rider Arrival: If the customer cancels after the delivery partner reaches the Pickup Location, a cancellation charge applies. The application automatically calculates the applicable charge using operational factors.",
      "Under the currently confirmed operational process, the cancellation charge is applied after cancellation rather than being displayed before the customer confirms cancellation.",
      "The stated internal operational rule treats this cancellation charge as final and does not provide a separate internal dispute process.",
      "Nothing in this section removes any statutory consumer rights or legal remedies that cannot lawfully be excluded.",
      "Cancellation After Goods Collection: Customers cannot cancel a booking after the delivery partner has collected the goods.",
      "Customers should refer to the Customer Terms & Conditions for the complete booking cancellation and delivery process.",
    ],
  },
  {
    id: 4,
    title: "Failed Delivery Due to Recipient Unavailability or Refusal",
    body: [
      "If the recipient is unavailable or refuses to accept the goods at the Delivery Location, the delivery partner contacts the customer and waits for further instructions. If delivery remains unsuccessful, the delivery partner returns the goods to the original Pickup Location.",
      "The return delivery is included in the original booking price. No additional return charge applies.",
      "The original booking amount remains payable.",
      "No refund is provided solely because delivery could not be completed due to recipient unavailability or refusal.",
      "This rule applies specifically to the failed-delivery circumstances described above and should not be interpreted as applying to every possible service failure.",
    ],
  },
  {
    id: 5,
    title: "Duplicate or Incorrect Payment",
    body: [
      "Bookfleet's confirmed payment workflow requires customers to pay the displayed booking amount after successful delivery.",
      "If a customer believes that a payment has been duplicated, incorrectly recorded or otherwise processed incorrectly, the customer should contact Bookfleet Support.",
      "Bookfleet will investigate the reported payment issue and verify the relevant transaction information.",
      "Where required, Bookfleet will coordinate with the relevant payment service provider to establish the transaction status.",
      "A refund will be considered where an incorrect deduction, duplicate payment or other refundable payment error is verified.",
      "Bookfleet does not promise an automatic refund merely because a customer reports a payment issue. The reported transaction must first be investigated.",
    ],
  },
  {
    id: 6,
    title: "Online Payment Deducted but Booking Payment Failed",
    body: [
      "If a customer's bank account or payment instrument is debited but the Bookfleet application displays the payment as failed, the customer should report the issue to Bookfleet Support.",
      "Bookfleet will verify the transaction with the relevant payment provider.",
      "If the payment provider confirms that the amount was successfully deducted but the amount cannot be recorded against the booking, Bookfleet will refund the verified amount to the original payment source.",
      "The refund is subject to successful verification and the relevant payment-provider process.",
      "Customers should retain relevant payment references or transaction details when reporting such issues.",
    ],
  },
  {
    id: 7,
    title: "Refund Processing",
    body: [
      "Refunds will be processed only after the relevant payment issue has been reviewed and the refund eligibility has been established.",
      "Where a refund is approved, the refund will be initiated through the applicable payment process.",
      "Refunds relating to online payments will be returned to the original payment source where applicable.",
      "The time required for the refunded amount to appear in the customer's account depends on the payment provider and banking process.",
      "Bookfleet does not guarantee a fixed number of days for refund completion.",
      "Customers should contact Bookfleet Support if they need assistance regarding a refund that has been initiated.",
    ],
  },
  {
    id: 8,
    title: "Refund Status and Customer Notifications",
    body: [
      "Bookfleet sends a notification when a refund is initiated.",
      "Customers may also contact Bookfleet Support for assistance with refund status.",
      "The notification of refund initiation should not be interpreted as confirmation that the amount has already been credited to the customer's bank account or payment instrument.",
      "Actual crediting time depends on the applicable payment provider and banking process.",
    ],
  },
  {
    id: 9,
    title: "How to Request a Refund or Report a Payment Issue",
    body: [
      "Customers may report refund-related concerns or payment issues through Bookfleet's available official support channels.",
      "When contacting Support, customers should provide relevant details such as:",
    ],
    list: [
      "Registered customer contact information.",
      "Booking reference, where available.",
      "Date and amount of the transaction.",
      "Payment reference or transaction ID, where applicable.",
      "A brief description of the issue.",
      "Supporting transaction evidence, where reasonably required.",
    ],
    body2: [
      "Bookfleet may request additional information necessary to investigate the reported issue.",
      "Customers should avoid sharing passwords, OTPs, full payment-card details or other sensitive authentication credentials when reporting a payment issue.",
    ],
  },
  {
    id: 10,
    title: "Non-Refundable or Unresolved Payment Situations",
    body: [
      "A refund is not automatically available merely because a customer requests cancellation.",
      "The following confirmed situations do not ordinarily result in a booking amount refund:",
    ],
    list: [
      "Cancellation before rider arrival, where no booking payment has been collected.",
      "Recipient unavailability or refusal after the delivery process, where the original booking amount remains payable under the applicable Terms.",
      "Other situations where no refundable amount has been collected or no payment error has been established.",
    ],
    body2: [
      "The above provisions do not exclude refunds or other remedies required under applicable law.",
    ],
  },
  {
    id: 11,
    title: "Payment Verification and Fraud Prevention",
    body: [
      "Bookfleet may verify transaction information with relevant payment providers when investigating a reported payment issue.",
      "Customers must provide accurate information when submitting refund or payment complaints.",
      "Bookfleet may decline a refund request where investigation establishes that no refundable payment was made or that the claim is unsupported, subject to applicable law.",
      "Any suspected fraudulent payment activity may be reviewed and handled in accordance with applicable law and platform procedures.",
    ],
  },
  {
    id: 12,
    title: "Policy Updates",
    body: [
      "Bookfleet may revise this Policy to reflect changes in payment processes, operational requirements, technology or applicable law.",
      "Updated versions will be published through the website or application with a revised effective or update date.",
      "Customers should periodically review this Policy to remain informed about applicable cancellation and refund procedures.",
    ],
  },
  {
    id: 13,
    title: "Governing Law",
    body: [
      "This Policy is governed by the laws of India.",
      "Any dispute arising in connection with this Policy will be handled by the courts or other competent authorities having jurisdiction in accordance with applicable Indian law.",
      "Nothing in this Policy limits mandatory statutory consumer rights or remedies.",
    ],
  },
  {
    id: 14,
    title: "Customer Support",
    body: [
      "For cancellation, refund, transaction verification or payment-related assistance, customers may contact Bookfleet through its available official support channels.",
    ],
  },
];

function CancellationRefundPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border bg-muted/40 py-14">
          <div className="container-page">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                <RefreshCw className="size-6 text-brand" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Legal</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Cancellation & Refund Policy</h1>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              Version: 1.0 &bull; Legal Entity: ZIPTO HYPERLOGISTICS PRIVATE LIMITED &bull; Website:{" "}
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
                This policy governs cancellations, payment obligations, failed transactions and
                refunds when using the Bookfleet platform. Please read it carefully alongside the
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
              Bookfleet® — Move Anything. Anytime.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
