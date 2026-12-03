import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "../components/ui/button";
import { useHotelTenant } from "../lib/hotelTenant";

const sections = [
  { id: "scope", title: "1. About this notice" },
  { id: "information", title: "2. Information handled" },
  { id: "google", title: "3. Google sign-in" },
  { id: "use", title: "4. How information is used" },
  { id: "sharing", title: "5. Sharing and service providers" },
  { id: "visibility", title: "6. Content visibility" },
  { id: "payments", title: "7. Payments and financial records" },
  { id: "storage", title: "8. Browser storage" },
  { id: "retention", title: "9. Retention and deletion" },
  { id: "security", title: "10. Security" },
  { id: "rights", title: "11. Your choices and requests" },
  { id: "children", title: "12. Children" },
  { id: "changes", title: "13. Changes to this notice" },
  { id: "contact", title: "14. Contact" },
];

const PrivacyPage = () => {
  const { tenant } = useHotelTenant();
  const hotelName = tenant?.name || "the participating hotel";
  const privacyEmail = tenant?.privacyContactEmail || tenant?.contactEmail || null;
  const privacyAddress = tenant?.privacyContactAddress || tenant?.contactAddress || null;
  const emailSource = tenant?.privacyContactEmail ? "Privacy contact" : "Guest contact";
  const addressSource = tenant?.privacyContactAddress ? "Privacy contact" : "Guest contact";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6 lg:py-16">
      <article className="mx-auto max-w-4xl">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to hotel
        </Link>

        <header className="rounded-2xl bg-sheraton-navy px-6 py-10 text-white sm:px-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sheraton-gold">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-sheraton-gold">{hotelName}</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
          <p className="mt-4 max-w-2xl leading-7 text-white/80">
            This notice explains how {hotelName} handles information when you use its guest services, including when you sign in with Google.
          </p>
          <p className="mt-5 text-sm text-white/70">Effective date: [Set date before publication]</p>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Privacy policy sections" className="h-fit rounded-xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">On this page</h2>
            <ol className="space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-sm leading-5 text-slate-600 hover:text-slate-950">{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 space-y-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <section id="scope" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">1. About {hotelName} and this notice</h2>
              <p className="leading-7 text-slate-700">The hotel whose website you are visiting is the guest-facing provider of the hotel services offered there. Those services use shared platform technology operated by <strong>Special Hospitality Solutions</strong>. This notice explains the information practices relevant to the hotel experience and the shared platform.</p>
              <p className="leading-7 text-slate-700">{hotelName} provides or arranges hotel-specific services and may access information needed to deliver them. Special Hospitality Solutions operates the shared technology and related platform services. The organizations may handle information for different purposes depending on the feature and their arrangements. For questions about a hotel service, contact the hotel; for platform-account questions, contact Special Hospitality Solutions.</p>
              <p className="leading-7 text-slate-700">The shared platform may serve multiple hotels. The hotel name and contacts shown here are resolved from the active hotel website; they do not change the centrally configured Google sign-in application.</p>
            </section>

            <section id="information" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">2. Information handled</h2>
              <p className="leading-7 text-slate-700">The information handled depends on the features you use. It may include:</p>
              <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-700">
                <li><strong>Account and profile details:</strong> name, email address, phone number, profile image, account role, organization, location, and profile information you provide.</li>
                <li><strong>Hotel services:</strong> guest and attendee names, contact details, room or delivery details, stay dates, guest counts, room preferences, special requests, event or spa bookings, and complaints.</li>
                <li><strong>Business and workforce features:</strong> worker and contractor profiles, supplier and vendor records, teams, tasks, work evidence, tenders, bids, contracts, milestones, and reviews.</li>
                <li><strong>Transactions and accounting:</strong> booking and order totals, currencies, payment status and references, invoice and tax details, payouts, and related accounting records.</li>
                <li><strong>Communications and content:</strong> messages, support requests, newsletter preferences, and files, photos, videos, voice notes, and attachments you submit.</li>
                <li><strong>Technical data:</strong> authentication and session information, device or browser details included with requests, timestamps, and service/security logs.</li>
              </ul>
              <p className="leading-7 text-slate-700">Please provide only information needed for the feature, and do not include payment credentials or sensitive information in messages or free-text fields.</p>
            </section>

            <section id="google" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">3. Google sign-in</h2>
              <p className="leading-7 text-slate-700">If you choose Google sign-in, Google authenticates you and returns basic account information, such as your name, email address, and profile image when available, to the shared platform used by {hotelName}. The platform uses this information to sign you in and create or update your account.</p>
              <p className="leading-7 text-slate-700">The permissions requested are shown in Google's sign-in flow. Information received through Google sign-in is used for authentication and the account purposes described here; it is not used for targeted advertising or sold.</p>
              <p className="leading-7 text-slate-700">The shared Google sign-in application is named “HotelSpecial” and is used across participating hotels. This name identifies the shared sign-in application, not the hotel you are visiting. Google’s sign-in screen and privacy-policy link are configured centrally and may not display the hotel-specific context shown on this page.</p>
            </section>

            <section id="use" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">4. How information is used</h2>
              <p className="leading-7 text-slate-700">Information is used to create and administer accounts; authenticate users; personalize the hotel experience; process bookings, orders, events, and service requests; manage communications between guests, hotels, workers, and organizations; support tasks, contracts, tenders, and work evidence; maintain payment, invoice, tax, and accounting records; administer loyalty or referral features; send requested service and subscription communications; prevent misuse; secure and troubleshoot the platform; and meet applicable legal or accounting obligations.</p>
              <p className="leading-7 text-slate-700">The exact purposes for a particular record depend on the feature and the organization providing it.</p>
            </section>

            <section id="sharing" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">5. Sharing and service providers</h2>
              <div className="space-y-3">
                <p className="leading-7 text-slate-700">Information may be shared with {hotelName} and its authorized personnel, relevant users or counterparties involved in your booking or work activity, and service providers that support the features you use. Depending on the feature, these providers include:</p>
                <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-700">
                  <li><strong>Supabase</strong> for account authentication and application data services.</li>
                  <li><strong>Google</strong> for Google sign-in.</li>
                  <li><strong>Flutterwave</strong> for payment processing.</li>
                  <li><strong>Brevo</strong> for email delivery.</li>
                  <li><strong>Firebase</strong> for selected backend processing.</li>
                  <li><strong>Backblaze B2</strong> for uploaded file storage.</li>
                  <li><strong>Mux</strong> for video delivery.</li>
                </ul>
                <p className="leading-7 text-slate-700">A provider receives information only in connection with the feature it supports; not every provider receives every type of information.</p>
              </div>
              <p className="leading-7 text-slate-700">Information may also be disclosed when required by law, to protect people or the platform, or in connection with a business transfer. Providers may process information under their own terms and in locations that vary by service.</p>
              <p className="leading-7 text-slate-700">We do not sell personal information or use it for targeted advertising.</p>
            </section>

            <section id="visibility" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">6. Content visibility</h2>
              <p className="leading-7 text-slate-700">Some profile, directory, portfolio, event, review, or community content may be visible to other users or the public depending on feature settings and your publication choices. Information submitted to bookings, orders, complaints, tasks, or business workflows may be visible to the hotel or organization and people who need it to respond or perform the work.</p>
              <p className="leading-7 text-slate-700">Files attached to certain workflows may use links accessible to people who have the link. Consider this before uploading confidential material and review any visibility settings before publishing.</p>
            </section>

            <section id="payments" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">7. Payments and financial records</h2>
              <p className="leading-7 text-slate-700">For enabled payment features, the platform may store transaction references, amounts, currency, status, invoice details, and related booking, order, tax, or accounting records. Payment information needed to complete a transaction may be sent to the provider identified in that payment flow. Business features may also maintain payout, withholding, foreign-exchange, or accounting records.</p>
              <p className="leading-7 text-slate-700">Payment methods and providers vary by feature. Payment credentials are handled through the payment flow and its provider; do not send card security codes or payment credentials through messages, complaints, or other free-text fields. Consult the provider’s privacy notice for details about its handling of payment information.</p>
            </section>

            <section id="storage" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">8. Browser storage</h2>
              <p className="leading-7 text-slate-700">The platform uses browser storage and cookies to support sign-in, checkout continuity, hotel preferences, and interface settings. Restricting these technologies may prevent some features from working.</p>
              <p className="leading-7 text-slate-700">We do not use analytics or advertising cookies.</p>
            </section>

            <section id="retention" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">9. Retention and deletion</h2>
              <p className="leading-7 text-slate-700">We retain personal information only for as long as needed for the purposes described in this notice, including providing services, maintaining account and transaction records, resolving disputes, protecting the platform, and meeting legal, tax, or accounting requirements. The specific retention period depends on the record type and applicable requirements. [Insert the approved retention periods for account, booking, payment, communications, and uploaded-file records before publication.]</p>
              <p className="leading-7 text-slate-700">Some information may remain in backups or be retained by an organization or service provider under its own obligations.</p>
            </section>

            <section id="security" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">10. Security</h2>
              <p className="leading-7 text-slate-700">We take reasonable measures to protect personal information against unauthorized access, loss, alteration, or misuse. No method of transmission or storage is completely secure.</p>
            </section>

            <section id="rights" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">11. Your choices and requests</h2>
              <p className="leading-7 text-slate-700">Depending on your location and the organization responsible for the information, applicable law may give you rights to request access, correction, deletion, or a copy of personal information, or to object to or restrict certain processing. You may manage some profile details in the platform. Newsletter recipients can unsubscribe using the link in the email.</p>
              <p className="leading-7 text-slate-700">For information related to your stay or services at {hotelName}, contact the hotel using the details below. For account or platform questions, contact the platform operator through its published support channel. A request may require identity verification; applicable rights and response periods depend on the circumstances and relevant law.</p>
            </section>

            <section id="children" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">12. Children</h2>
              <p className="leading-7 text-slate-700">The platform is not intended for children to create accounts independently. A parent, guardian, or booking organizer may provide a child’s information when arranging a stay or event. The hotel’s age-related requirements may apply to the services it provides.</p>
            </section>

            <section id="changes" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">13. Changes to this notice</h2>
              <p className="leading-7 text-slate-700">This notice may be updated as the platform or its practices change. The current version will be posted here with its effective date. If applicable law requires additional notice or consent, those steps should be taken.</p>
            </section>

            <section id="contact" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">14. Contact</h2>
              <p className="leading-7 text-slate-700">For privacy questions about hotel-specific services, contact <strong>{hotelName}</strong>:</p>
              <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-800">
                {privacyEmail ? <p><strong>{emailSource} email:</strong> <a className="underline" href={`mailto:${privacyEmail}`}>{privacyEmail}</a></p> : <p><strong>Privacy email:</strong> Not provided by this hotel.</p>}
                {privacyAddress ? <p><strong>{addressSource} address:</strong> {privacyAddress}</p> : <p><strong>Privacy postal address:</strong> Not provided by this hotel.</p>}
              </div>
              <p className="leading-7 text-slate-700">For questions about the shared platform, contact Special Hospitality Solutions:</p>
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                <p>Privacy email: [Add a monitored platform privacy email before publication]</p>
                <p>Postal address: [Add the operator’s business address before publication]</p>
              </div>
            </section>

            <div className="border-t border-slate-200 pt-6 text-sm leading-6 text-slate-600">
              <p>The hotel and platform operator should review this notice with qualified legal counsel and complete the contact and retention details before publication.</p>
              <Button asChild variant="outline" className="mt-5"><Link to="/">Return to hotel</Link></Button>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};

export default PrivacyPage;
