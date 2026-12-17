import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Data Deletion",
  description: "How to ask VetOS to delete or export your data, including WhatsApp details used by your clinic.",
  alternates: { canonical: "/data-deletion" },
};

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="Data Deletion"
      updated="December 2026"
      sections={[
        {
          title: "Who this page is for",
          body: "This page explains how to ask for your data to be deleted from VetOS. It applies to clinic staff who use VetOS, and to pet owners whose details a clinic has entered into VetOS, for example a phone number used for WhatsApp messages.",
        },
        {
          title: "Pet owners: start with your clinic",
          body: "Records about you and your pets are entered by your clinic and belong to that clinic. You can ask your clinic to correct or delete them. You can also email us at the address below, and we will pass the request to the clinic that holds your records.",
        },
        {
          title: "Clinics: how to request deletion",
          body: (
            <>
              Email{" "}
              <a className="font-medium text-brand underline" href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>{" "}
              from the email address registered with your VetOS clinic. Tell us the clinic name and whether you want your whole clinic account removed or only specific records. Clinics may also ask for an export of their records before deletion.
            </>
          ),
        },
        {
          title: "What to include in your request",
          body: "Your name, the clinic name, the phone number or email linked to the records, and what you want deleted. We may ask you to confirm your identity before we act, so that nobody can delete another person's records.",
        },
        {
          title: "What happens next",
          body: "We reply to confirm we have your request and tell you what will be deleted. Some records, such as invoices and tax records, may have to be kept for legal or accounting reasons. If so, we will tell you which ones and why.",
        },
        {
          title: "WhatsApp",
          body: "Messages your clinic sent through WhatsApp are also held by WhatsApp (Meta) under its own terms. Deleting data from VetOS does not remove copies held on a person's own phone or by Meta.",
        },
      ]}
    />
  );
}
