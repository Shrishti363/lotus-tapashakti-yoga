import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/PolicyPage";

const title = "Terms & Conditions | Yogatapashakti";
const description = "Terms for attending Yogatapashakti classes, workshops and online sessions.";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PolicyPage title="Terms & Conditions" sections={sections} />,
});

const sections = [
  { heading: "Participation", body: "Please inform your instructor of any health conditions before practice. Practise within your comfort and follow guidance carefully. [Replace with your final wording.]" },
  { heading: "Bookings", body: "Class slots are confirmed once acknowledged by Yogatapashakti on WhatsApp or email." },
  { heading: "Online sessions", body: "Session links are personal and must not be shared or recorded without permission." },
];
