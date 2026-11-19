import { createFileRoute, Link } from "@tanstack/react-router";
import { UserX, Mail, MapPin, Smartphone, Users } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete Account | Bookfleet" },
      {
        name: "description",
        content:
          "Request deletion of your Bookfleet customer or delivery partner account. Learn what happens after you submit a request.",
      },
      { property: "og:title", content: "Delete Account | Bookfleet" },
    ],
  }),
  component: DeleteAccountPage,
});

function DeleteAccountPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* ── Hero ── */}
        <section className="border-b border-border bg-muted/40 py-14">
          <div className="container-page">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-red-500/10 ring-1 ring-red-500/20">
                <UserX className="size-6 text-red-500" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Account</p>
                <h1 className="text-3xl font-extrabold md:text-4xl">Delete Account</h1>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              Bookfleet respects your privacy and provides customers and delivery partners with the
              option to request deletion of their accounts. Legal Entity:{" "}
              <span className="font-medium text-foreground">ZIPTO HYPERLOGISTICS PRIVATE LIMITED</span>
            </p>
          </div>
        </section>

        {/* ── Content ── */}
        <div className="container-page py-12">
          <div className="mx-auto max-w-3xl space-y-10">

            {/* Intro banner */}
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
              <p className="text-sm font-semibold text-foreground">Important — Account deletion is permanent</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                If you no longer wish to use Bookfleet, you can submit an account deletion request
                through the relevant mobile application or by contacting Bookfleet Support. Once
                deleted, your account cannot be restored through the ordinary login process.
              </p>
            </div>

            {/* Section 1 — Customer account */}
            <section id="section-1">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl bg-brand/10">
                  <Smartphone className="size-4 text-brand" />
                </div>
                <h2 className="text-lg font-extrabold">
                  <span className="mr-2 text-brand">1.</span>Delete Your Customer Account
                </h2>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                If you are a customer using the Bookfleet Customer App, you may request deletion of
                your account through either of the following methods.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-sm font-bold text-foreground">Option A — Through the Customer App</p>
                  <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {[
                      "Open the Bookfleet Customer App.",
                      "Access the account deletion option available in the application.",
                      "Submit your account deletion request.",
                      "Complete any identity verification required by Bookfleet.",
                      "Your request will be processed subject to completion of active bookings and applicable legal requirements.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10px] font-bold text-brand">{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-sm font-bold text-foreground">Option B — Through Bookfleet Support</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact Bookfleet Support and provide your registered mobile number or email
                    address with sufficient information to identify your account.
                  </p>
                  <div className="mt-4 space-y-2">
                    <a href="mailto:support@bookfleet.in" className="flex items-center gap-2 text-sm text-brand hover:underline underline-offset-2">
                      <Mail className="size-4 shrink-0" /> support@bookfleet.in
                    </a>
                    <a href="tel:+919090029996" className="flex items-center gap-2 text-sm text-brand hover:underline underline-offset-2">
                      <Mail className="size-4 shrink-0" /> +91 9090029996
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2 — Delivery partner account */}
            <section id="section-2">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl bg-brand/10">
                  <Users className="size-4 text-brand" />
                </div>
                <h2 className="text-lg font-extrabold">
                  <span className="mr-2 text-brand">2.</span>Delete Your Delivery Partner Account
                </h2>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                If you are a delivery partner using the Bookfleet Partner App, you may request
                deletion of your account through either of the following methods.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-sm font-bold text-foreground">Option A — Through the Partner App</p>
                  <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {[
                      "Open the Bookfleet Partner App.",
                      "Access the account deletion option available in the application.",
                      "Submit your account deletion request.",
                      "Complete any identity verification required by Bookfleet.",
                      "Your request will be processed after any active delivery has been completed or appropriately resolved.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10px] font-bold text-brand">{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-sm font-bold text-foreground">Option B — Through Bookfleet Support</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact Bookfleet Support and provide your registered mobile number or email
                    address with sufficient information to identify your Partner App account.
                  </p>
                  <div className="mt-4 space-y-2">
                    <a href="mailto:support@bookfleet.in" className="flex items-center gap-2 text-sm text-brand hover:underline underline-offset-2">
                      <Mail className="size-4 shrink-0" /> support@bookfleet.in
                    </a>
                    <a href="tel:+919090029996" className="flex items-center gap-2 text-sm text-brand hover:underline underline-offset-2">
                      <Mail className="size-4 shrink-0" /> +91 9090029996
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Sections 3–9 prose */}
            {[
              {
                id: 3,
                title: "Identity Verification",
                body: [
                  "To protect your account and prevent unauthorised deletion requests, Bookfleet may verify your identity before processing a request.",
                  "Verification may be completed through the relevant application or Bookfleet Support using reasonable verification procedures.",
                  "Additional information may be requested where necessary to establish the identity or authority of the requester.",
                ],
              },
              {
                id: 4,
                title: "Active Bookings and Deliveries",
                body: [
                  "Account deletion requests are subject to the appropriate resolution of active platform activities.",
                  "For customers: Active bookings must be completed or appropriately resolved before the deletion request is processed.",
                  "For delivery partners: Accepted active deliveries must be completed or appropriately resolved before the deletion request is processed.",
                  "This helps protect customer goods, delivery partners and the proper handling of ongoing transactions.",
                ],
              },
              {
                id: 5,
                title: "Outstanding Payments and Settlements",
                body: [
                  "Outstanding payments, earnings, cash collections, disputes or settlement matters do not automatically prevent account deletion.",
                  "However, Bookfleet may retain relevant transaction and financial records where reasonably necessary for reconciliation, legal compliance, dispute resolution or other legitimate purposes.",
                  "The retention of such records does not mean that the deleted account remains active for ordinary platform use.",
                ],
              },
              {
                id: 6,
                title: "What Happens After You Request Deletion?",
                body: ["After receiving your request, Bookfleet will:"],
                list: [
                  "Receive and review the deletion request.",
                  "Verify your identity where reasonably necessary.",
                  "Check for active bookings or accepted deliveries that require completion or resolution.",
                  "Identify any information that must be retained for legitimate or legal purposes.",
                  "Process permanent account deletion as soon as reasonably possible, subject to applicable requirements.",
                  "Provide confirmation after successful processing.",
                ],
                body2: [
                  "If your request cannot be completed immediately, Bookfleet will inform you of the reason and take appropriate steps to process it as soon as reasonably possible.",
                ],
              },
              {
                id: 7,
                title: "What Happens to Your Personal Information?",
                body: [
                  "Following successful account deletion, Bookfleet will delete personal information that is no longer required for a lawful or legitimate purpose, subject to applicable legal and technical requirements.",
                  "Certain information may need to be retained for purposes such as:",
                ],
                list: [
                  "Legal and regulatory compliance.",
                  "Financial and accounting obligations.",
                  "Outstanding transaction reconciliation.",
                  "Fraud prevention and investigation.",
                  "Resolving complaints or disputes.",
                  "Establishing, exercising or defending legal claims.",
                ],
                body2: [
                  "Where appropriate, retained information may be anonymised or securely disposed of when it is no longer required.",
                ],
              },
              {
                id: 8,
                title: "Account Deletion is Permanent",
                body: ["Successful account deletion is intended to be permanent. Once your account has been deleted:"],
                list: [
                  "You will no longer be able to access the deleted account.",
                  "Your previous account will not be restored through the ordinary login process.",
                  "You may need to register again if you wish to use Bookfleet in the future.",
                  "Any information retained for legitimate or legal purposes will remain subject to applicable retention requirements.",
                ],
                body2: ["Re-registration will be subject to the applicable registration and verification procedures."],
              },
              {
                id: 9,
                title: "Deletion Confirmation",
                body: [
                  "After successful processing, Bookfleet will provide confirmation through the relevant application notification, where available, and the registered email address.",
                  "If you have questions about the status of your request, you may contact Bookfleet Support.",
                ],
              },
            ].map((section) => (
              <section key={section.id} className="scroll-mt-24" id={`section-${section.id}`}>
                <h2 className="mb-4 text-lg font-extrabold">
                  <span className="mr-2 text-brand">{section.id}.</span>
                  {section.title}
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {section.body.map((para, i) => <p key={i}>{para}</p>)}
                  {section.list && (
                    <ul className="ml-4 list-disc space-y-1.5 pl-2">
                      {section.list.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  )}
                  {section.body2?.map((para, i) => <p key={`b2-${i}`} className="pt-1">{para}</p>)}
                </div>
              </section>
            ))}

            {/* Related policies */}
            <section id="section-11">
              <h2 className="mb-4 text-lg font-extrabold">
                <span className="mr-2 text-brand">10.</span>Related Policies
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { label: "Privacy Policy", to: "/privacy-policy" },
                  { label: "Terms & Conditions", to: "/terms-and-conditions" },
                  { label: "Data Deletion Policy", to: "/data-deletion-policy" },
                  { label: "Rider Privacy Policy", to: "/rider-privacy-policy" },
                  { label: "Rider Terms & Conditions", to: "/rider-terms-conditions" },
                  { label: "Rider Data Deletion Policy", to: "/rider-data-deletion" },
                ].map(({ label, to }) => (
                  <Link
                    key={label}
                    to={to as any}
                    className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm font-medium transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand"
                  >
                    <span className="size-1.5 rounded-full bg-brand" />
                    {label}
                  </Link>
                ))}
              </div>
            </section>

            {/* Contact block */}
            <div className="rounded-2xl border border-border bg-muted/30 p-6">
              <h2 className="mb-1 text-base font-extrabold">Contact Bookfleet Support</h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Please mention whether your request relates to a Customer App account or a Partner App account.
              </p>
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
