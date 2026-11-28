import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How EventroneX handles the details you share when you contact us on WhatsApp, phone or email.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Privacy *policy*"
      updated="28 November 2026"
      sections={[
        {
          heading: "What this website collects",
          body: [
            "The website has no sign-up, no contact form that stores data and no advertising trackers. Our hosting provider may keep standard server logs (such as IP address, browser and pages requested) for security and reliability.",
            "The website remembers, in your browser only, whether you've already seen the intro animation and the WhatsApp reminder, so they don't repeat during your visit.",
          ],
        },
        {
          heading: "When you contact us",
          body: [
            "When you message us on WhatsApp, call or email, we receive the details you choose to share, such as your name, number, event type, date, city and budget. We use them only to answer you, prepare a quote and deliver the event or order you ask for.",
            "Messages sent from the website open WhatsApp with a pre-filled note that may include the page you were viewing, so our team has context. You can edit it before sending.",
          ],
        },
        {
          heading: "Sharing",
          body: [
            "We don't sell your details. We share only what's needed with vendors working on your event (for example a venue or printer), and only for that event.",
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "WhatsApp, YouTube (our showreel uses the privacy-enhanced youtube-nocookie.com player), Instagram and Google Maps handle data under their own privacy policies when you use them.",
          ],
        },
        {
          heading: "Your choices",
          body: [`To ask what we hold about you, or to have it deleted, email ${site.email} or message ${site.phones[0].display}.`],
        },
      ]}
    />
  );
}
