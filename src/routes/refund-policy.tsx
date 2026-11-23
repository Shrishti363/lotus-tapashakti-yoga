import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/PolicyPage";

const title = "Refund Policy | Yogatapashakti";
const description = "Refund and rescheduling terms for Yogatapashakti classes and workshops.";

export const Route = createFileRoute("/refund-policy")({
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
  component: () => <PolicyPage title="Refund Policy" sections={sections} />,
});

const sections = [
  { heading: "Cancellations", body: "[Add your cancellation window, e.g. 24 hours before a session.]" },
  { heading: "Refunds", body: "[Add whether fees are refundable, transferable or adjustable against future sessions.]" },
  { heading: "Workshops", body: "[Add specific terms for paid workshops and events.]" },
];
