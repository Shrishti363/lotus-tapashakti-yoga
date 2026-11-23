import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/PolicyPage";

const title = "Privacy Policy | Yogatapashakti";
const description = "How Yogatapashakti collects, uses and protects your personal information.";

export const Route = createFileRoute("/privacy-policy")({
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
  component: () => <PolicyPage title="Privacy Policy" sections={sections} />,
});

const sections = [
  { heading: "Information we collect", body: "When you book a trial or send an enquiry we receive your name, phone number, email and the details you share. [Replace with your final wording.]" },
  { heading: "How we use it", body: "We use your details only to respond to enquiries, schedule classes and share updates you have asked for. We never sell your information." },
  { heading: "Contact", body: "For any privacy questions, write to yogatapashakti@gmail.com." },
];
