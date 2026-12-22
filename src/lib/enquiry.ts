import { studio } from "@/config/studio";
export type RequestDetails =
  | { kind: "general" }
  | { kind: "project" | "service" | "budget"; name: string }
  | { kind: "consultation"; fields: Record<string, string> };
export function messageFor(request: RequestDetails) {
  const hello = "Hello " + studio.name + ", I’d like ";
  switch (request.kind) {
    case "general":
      return hello + "to discuss my space with you.";
    case "service":
      return hello + "to enquire about " + request.name + ".";
    case "project":
      return hello + "a design similar to “" + request.name + "”.";
    case "budget":
      return (
        hello +
        "to discuss interior options for my budget (" +
        request.name +
        ")."
      );
    case "consultation":
      return [
        hello + "a free consultation.",
        ...Object.entries(request.fields)
          .filter(([, value]) => value.trim())
          .map(([key, value]) => key + ": " + value.trim()),
      ].join("\n");
  }
}
export function whatsappURL(message: string, number = studio.whatsapp) {
  const digits = number.replace(/\D/g, "");
  return /^[1-9]\d{10,14}$/.test(digits)
    ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(message)
    : null;
}
export function validMobile(input: string) {
  return /^(?:\+?91)?[6-9]\d{9}$/.test(input.replace(/[\s()-]/g, ""));
}
