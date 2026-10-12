import { ogImage, ogSize } from "@/lib/og";

export const alt = "EventroneX – Events people never forget";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    title: "Events people never forget",
    label: "Events · Production · Digital Marketing",
    photo: "/images/projects/weddings/event-04.jpg",
  });
}
