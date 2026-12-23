"use server";

import { enquiryCategories, partnershipTypes } from "@/content/site";
import { deliverEnquiry } from "@/lib/delivery";
import {
  type EnquiryState,
  type FieldErrors,
  looksLikeSpam,
  requireField,
  text,
  validateEmail,
  validateUrl,
} from "@/lib/enquiry";

const UNAVAILABLE =
  "Our enquiry inbox isn't connected yet, so we couldn't send your message. Nothing was stored. Please try again soon.";
const FAILED = "Something went wrong while sending your message. Please try again in a few minutes.";
const label = <T extends { value: string; label: string }>(list: readonly T[], v: string) =>
  list.find((x) => x.value === v)?.label ?? v;

export async function submitPartnershipEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  const values = {
    fullName: text(fd, "fullName", 120),
    organisation: text(fd, "organisation", 160),
    email: text(fd, "email", 200),
    website: text(fd, "website", 200),
    partnershipType: text(fd, "partnershipType", 40),
    contribution: text(fd, "contribution", 1000),
    message: text(fd, "message", 4000),
  };

  // Bots get a quiet success so they learn nothing; nothing is sent.
  if (looksLikeSpam(fd)) return { status: "success", message: "Thank you." };

  const errors: FieldErrors = {};
  requireField(errors, "fullName", values.fullName, "your full name");
  requireField(errors, "organisation", values.organisation, "your organisation's name (or “Individual”)");
  validateEmail(errors, values.email);
  validateUrl(errors, "website", values.website);
  if (!partnershipTypes.some((t) => t.value === values.partnershipType)) errors.partnershipType = "Please choose a type of partnership.";
  requireField(errors, "message", values.message, "a short message");

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const result = await deliverEnquiry({
    subject: `Partnership enquiry: ${values.organisation}`,
    replyTo: values.email,
    fields: [
      ["Enquiry type", "Partnership / sponsorship"],
      ["Name", values.fullName],
      ["Organisation", values.organisation],
      ["Email", values.email],
      ["Website", values.website],
      ["Partnership interest", label(partnershipTypes, values.partnershipType)],
      ["Proposed contribution", values.contribution],
      ["Message", values.message],
    ],
  });

  if (!result.ok) {
    return { status: result.reason === "unconfigured" ? "unavailable" : "error", message: result.reason === "unconfigured" ? UNAVAILABLE : FAILED, values };
  }
  return {
    status: "success",
    message: `Thank you, ${values.fullName.split(" ")[0]}. Your enquiry has reached the BOYI team and we'll reply to ${values.email}.`,
  };
}

export async function submitGeneralEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  const values = {
    name: text(fd, "name", 120),
    email: text(fd, "email", 200),
    category: text(fd, "category", 40),
    message: text(fd, "message", 4000),
  };

  if (looksLikeSpam(fd)) return { status: "success", message: "Thank you." };

  const errors: FieldErrors = {};
  requireField(errors, "name", values.name, "your name");
  validateEmail(errors, values.email);
  if (!enquiryCategories.some((c) => c.value === values.category)) errors.category = "Please choose what your enquiry is about.";
  requireField(errors, "message", values.message, "your message");

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const category = label(enquiryCategories, values.category);
  const result = await deliverEnquiry({
    subject: `[${category}] Website enquiry from ${values.name}`,
    replyTo: values.email,
    fields: [
      ["Enquiry type", category],
      ["Name", values.name],
      ["Email", values.email],
      ["Message", values.message],
    ],
  });

  if (!result.ok) {
    return { status: result.reason === "unconfigured" ? "unavailable" : "error", message: result.reason === "unconfigured" ? UNAVAILABLE : FAILED, values };
  }
  return {
    status: "success",
    message: `Thank you, ${values.name.split(" ")[0]}. Your message has reached the BOYI team and we'll reply to ${values.email}.`,
  };
}
