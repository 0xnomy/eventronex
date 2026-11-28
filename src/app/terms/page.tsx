import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms for using the EventroneX website and requesting quotes for event management, marketing and merchandise services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Terms of *use*"
      updated="28 November 2026"
      sections={[
        {
          heading: "About these terms",
          body: [
            `This website is operated by ${site.name} (Company NTN ${site.ntn}), an event management and marketing company with offices in Karachi, Lahore and Rawalpindi/Islamabad, Pakistan. By using the website you agree to these terms.`,
          ],
        },
        {
          heading: "Quotes and bookings",
          body: [
            "Information on this website, including service descriptions and merchandise items, is for general information. It is not an offer or a binding price.",
            "Quotes are shared directly by our team (usually on WhatsApp or email) and are based on the details you provide. A booking is confirmed only when both parties agree the scope, price and payment terms in writing.",
          ],
        },
        {
          heading: "Our work and content",
          body: [
            "Photos, videos, 3D renders, designs and text on this website belong to EventroneX or are used with permission of our clients and partners. Client names and logos are shown to describe work we have done and remain the property of their owners.",
            "You may share links to our pages. Please don't copy or reuse our images, designs or text without written permission.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "The website links to services we don't control, such as WhatsApp, YouTube, Instagram and Google Maps. Their own terms and privacy policies apply when you use them.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "We work to keep this website accurate and available, but it is provided as is. To the extent allowed by law, EventroneX is not liable for losses arising from use of the website itself. Responsibilities for any event or order are set out in the agreement for that job.",
          ],
        },
        {
          heading: "Contact",
          body: [`Questions about these terms: ${site.email} or ${site.phones[0].display}.`],
        },
      ]}
    />
  );
}
