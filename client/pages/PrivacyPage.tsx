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
              <p className="leading-7 text-slate-700">This guest-facing service is provided in the name of <strong>{hotelName}</strong> using shared platform technology operated by <strong>Special Hospitality Solutions</strong>. This page explains information practices across the platform while showing contact details for the hotel website you are visiting.</p>
              <p className="leading-7 text-slate-700">{hotelName} provides or arranges hotel-specific services and may access information needed to deliver them. Special Hospitality Solutions operates the shared technology and related platform services. The parties’ legal responsibilities depend on the information and activity involved and on their arrangements; this notice does not assign a legal controller, processor, or joint-controller status that has not been confirmed.</p>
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
              <p className="leading-7 text-slate-700">If you choose Google sign-in, Google authenticates you and returns account information to the shared platform used by {hotelName}. The platform uses basic profile information, such as your name, email address, and profile image, to sign you in and create or complete your account.</p>
              <p className="leading-7 text-slate-700">The exact Google permissions are controlled by the Google and Supabase project configuration and should be checked there. This policy does not state that the platform accesses Gmail, Drive, contacts, or other Google content. Google sign-in data is used for authentication and the account/profile purposes described here, not sold or used for targeted advertising.</p>
              <p className="leading-7 text-slate-700">The shared sign-in application may be used across participating hotels. If its centrally configured Google app name is “HotelPass,” that is the shared sign-in label, not a different hotel name; the name and permissions shown to you depend on the live Google configuration. Google’s sign-in screen and privacy-policy link are configured centrally and may not display the hotel-specific context shown on this page.</p>
            </section>

            <section id="use" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">4. How information is used</h2>
              <p className="leading-7 text-slate-700">Information is used to create and administer accounts; authenticate users; personalize the hotel experience; process bookings, orders, events, and service requests; manage communications between guests, hotels, workers, and organizations; support tasks, contracts, tenders, and work evidence; maintain payment, invoice, tax, and accounting records; administer loyalty or referral features; send requested service and subscription communications; prevent misuse; secure and troubleshoot the platform; and meet applicable legal or accounting obligations.</p>
              <p className="leading-7 text-slate-700">The exact purposes for a particular record depend on the feature and the organization providing it.</p>
            </section>

            <section id="sharing" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">5. Sharing and service providers</h2>
              <p className="leading-7 text-slate-700">Information may be shared with {hotelName} and its authorized personnel, relevant users or counterparties involved in your booking or work activity, and service providers required for enabled features. Application code references Supabase for authentication and database services; Google for sign-in; Flutterwave for payment flows; Brevo for email delivery; Firebase-hosted functions for backend workflows; Backblaze B2 for file storage; Mux for video playback; and Zoho Books or connected accounting services where configured.</p>
              <p className="leading-7 text-slate-700">Information may also be disclosed when required by law, to protect people or the platform, or in connection with a relevant business transfer. Which providers receive information depends on the feature and tenant configuration. Provider contracts, processing terms, and data locations must be confirmed separately; the application code alone does not establish them.</p>
              <p className="leading-7 text-slate-700">The platform is not described as selling personal information or using it for targeted advertising.</p>
            </section>

            <section id="visibility" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">6. Content visibility</h2>
              <p className="leading-7 text-slate-700">Some profile, directory, portfolio, event, review, or community content may be visible to other users or the public depending on feature settings and your publication choices. Information submitted to bookings, orders, complaints, tasks, or business workflows may be visible to the hotel or organization and people who need it to respond or perform the work.</p>
              <p className="leading-7 text-slate-700">Files attached to certain workflows may use links accessible to people who have the link. Consider this before uploading confidential material and review any visibility settings before publishing.</p>
            </section>

            <section id="payments" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">7. Payments and financial records</h2>
              <p className="leading-7 text-slate-700">For enabled payment features, the platform may store transaction references, amounts, currency, status, invoice details, and related booking, order, tax, or accounting records. Payment information needed to complete a transaction may be sent to the provider identified in that payment flow. Business features may also maintain payout, withholding, foreign-exchange, or accounting records.</p>
              <p className="leading-7 text-slate-700">Payment methods vary by feature. The application code reviewed does not establish that full card numbers or security codes are stored by the platform. Consult the payment provider’s notice for its handling of payment information.</p>
            </section>

            <section id="storage" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">8. Browser storage</h2>
              <p className="leading-7 text-slate-700">The platform uses browser storage for functions such as session or checkout continuity, tenant and theme preferences, and interface state. A component also writes a cookie for sidebar state. Supabase authentication may store session information in the browser based on the active client configuration. These technologies support requested platform functionality.</p>
              <p className="leading-7 text-slate-700">No analytics or advertising tracking SDK was found in the application code reviewed. Restricting storage or cookies may prevent sign-in, booking access, or other features from working.</p>
            </section>

            <section id="retention" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">9. Retention and deletion</h2>
              <p className="leading-7 text-slate-700">Information is retained as needed to provide services, maintain account and transaction history, resolve disputes, protect the platform, and meet legal, tax, or accounting obligations. Retention periods vary by record type and organization. A complete retention schedule, backup-deletion process, and self-service account deletion process have not been verified, so no specific deletion timeline is promised here.</p>
              <p className="leading-7 text-slate-700">Some information may remain in backups or be retained by an organization or service provider under its own obligations.</p>
            </section>

            <section id="security" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">10. Security</h2>
              <p className="leading-7 text-slate-700">Technical and organizational measures are intended to protect information against unauthorized access, loss, alteration, or misuse. No service or transmission method can be guaranteed completely secure. Specific security controls and incident procedures depend on the production configuration.</p>
            </section>

            <section id="rights" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">11. Your choices and requests</h2>
              <p className="leading-7 text-slate-700">Depending on your location and the organization responsible for the information, applicable law may give you rights to request access, correction, deletion, or a copy of personal information, or to object to or restrict certain processing. You may manage some profile details in the platform. Newsletter recipients can unsubscribe using the link in the email.</p>
              <p className="leading-7 text-slate-700">For information related to your stay or services at {hotelName}, contact the hotel using the details below. For account or platform questions, contact the platform operator through its published support channel. A request may require identity verification; applicable rights and response periods depend on the circumstances and relevant law.</p>
            </section>

            <section id="children" className="scroll-mt-8 space-y-3">
              <h2 className="text-xl font-semibold text-slate-950">12. Children</h2>
              <p className="leading-7 text-slate-700">The platform is not designed for children to create accounts independently. A parent, guardian, or booking organizer may provide information about a child when arranging a stay or event. The participating hotel should apply the age-related requirements relevant to the service it provides.</p>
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
              <p className="leading-7 text-slate-700">The shared platform technology is operated by Special Hospitality Solutions. The operator’s privacy contact details must be added to the platform’s public support information before this notice is treated as complete.</p>
            </section>

            <div className="border-t border-slate-200 pt-6 text-sm leading-6 text-slate-600">
              <p>This policy reflects application behavior reviewed to date. The platform operator and each participating hotel should confirm their actual responsibilities, live authentication and provider settings, retention practices, jurisdiction-specific requirements, and contact channels with qualified legal counsel before relying on this notice as final.</p>
              <Button asChild variant="outline" className="mt-5"><Link to="/">Return to hotel</Link></Button>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};

export default PrivacyPage;
