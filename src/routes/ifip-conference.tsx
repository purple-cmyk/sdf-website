import { createFileRoute } from "@tanstack/react-router";
import { IfipConferencePage } from "@/components/site/ifip-conference-page";

export const Route = createFileRoute("/ifip-conference")({
  component: IfipConferencePage,
  head: () => ({
    meta: [
      {
        title: "Register | IFIP WG 11.9 Conference on Digital Forensics",
      },
      {
        name: "description",
        content:
          "Conference registration, membership pathways, and participation guidelines for the IFIP Working Group 11.9 International Conference on Digital Forensics, hosted with the Society of Digital Forensic.",
      },
    ],
  }),
});
