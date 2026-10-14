import { ogImage, ogSize } from "@/lib/og";

export const alt = "EventroneX – We Create Experiences. You Create Memories.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    title: "We Create Experiences. You Create Memories.",
    label: "Events · Marketing · Experiences",
    photo: "/images/projects/startup-summit-2025-gb/event-04.jpg",
  });
}
