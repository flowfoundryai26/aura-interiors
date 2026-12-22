"use client";
import { useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { properties, services, budgets } from "@/config/studio";
import { validMobile } from "@/lib/enquiry";
import { Chat, useEnquiry } from "./Enquiry";

type Field = {
  label: string;
  autoComplete?: string;
  type?: string;
  choices?: string[];
  optional?: boolean;
};
const fields: Field[] = [
  { label: "Full name", autoComplete: "name" },
  { label: "Mobile", type: "tel", autoComplete: "tel" },
  { label: "Email", type: "email", autoComplete: "email", optional: true },
  { label: "City", autoComplete: "address-level2" },
  { label: "Property type", choices: properties },
  { label: "Estimated budget", choices: budgets },
];
export function Consultation() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [budget, setBudget] = useState("");
  const { open, preview } = useEnquiry();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget,
      data = new FormData(form);
    const problems: Record<string, string> = {},
      answers: Record<string, string> = {};
    for (const { label, optional, choices } of fields) {
      const value = String(data.get(label) || "").trim();
      if (!value && !optional)
        problems[label] =
          (choices ? "Choose " : "Enter ") +
          "your " +
          label.toLowerCase() +
          ".";
      else if (label === "Mobile" && !validMobile(value))
        problems[label] =
          "Enter a 10-digit Indian mobile number, with or without +91.";
      else if (
        label === "Email" &&
        value &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      )
        problems[label] = "Enter a valid email address.";
      answers[label] = value;
    }
    answers.Services = data.getAll("Services").join(", ");
    if (!answers.Services) problems.Services = "Choose at least one service.";
    answers.Notes = String(data.get("Notes") || "").trim();
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      form.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
      return;
    }
    open({ kind: "consultation", fields: answers });
  }
  function error(label: string) {
    return errors[label] ? (
      <span id={"error-" + label.replaceAll(" ", "-")} role="alert">
        {errors[label]}
      </span>
    ) : null;
  }
  return (
    <form
      method="post"
      noValidate
      onSubmit={submit}
      className="grid gap-5 sm:grid-cols-2"
      onChange={(event) => {
        const name = event.target.getAttribute("name") || "";
        if (errors[name]) setErrors({ ...errors, [name]: "" });
      }}
    >
      {fields.map(({ label, type, choices, autoComplete, optional }) => {
        const attrs = {
          name: label,
          required: !optional,
          "aria-invalid": !!errors[label],
          "aria-describedby": errors[label]
            ? "error-" + label.replaceAll(" ", "-")
            : undefined,
        };
        return (
          <label key={label}>
            {label}
            {optional && " (optional)"}
            {choices ? (
              <select
                {...attrs}
                defaultValue=""
                onChange={(e) => {
                  if (label === "Estimated budget") setBudget(e.target.value);
                }}
              >
                <option disabled value="">
                  Select an option
                </option>
                {choices.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            ) : (
              <input
                {...attrs}
                type={type || "text"}
                autoComplete={autoComplete}
                maxLength={120}
                placeholder={type === "tel" ? "+91" : undefined}
              />
            )}
            {error(label)}
          </label>
        );
      })}
      {budget && (
        <Chat
          className="col-span-full textlink justify-self-start"
          request={{ kind: "budget", name: budget }}
        >
          Discuss this budget on WhatsApp
        </Chat>
      )}
      <fieldset
        aria-describedby={errors.Services ? "error-Services" : undefined}
        className="col-span-full"
      >
        <legend>
          Services <span>(choose one or more)</span>
        </legend>
        <div className="grid sm:grid-cols-2">
          {services.map((s) => (
            <label key={s.name}>
              <input type="checkbox" name="Services" value={s.name} />
              {s.name}
            </label>
          ))}
        </div>
        {error("Services")}
      </fieldset>
      <label className="col-span-full">
        Notes (optional)
        <textarea
          rows={3}
          name="Notes"
          maxLength={1000}
          placeholder="Rooms, finishes or a move-in date…"
        />
      </label>
      <button className="btn col-span-full" type="submit">
        <FaWhatsapp size={21} />
        Get Free Consultation on WhatsApp
      </button>
      <small className="col-span-full">
        Tap Send in WhatsApp to share your enquiry. This form doesn’t book an
        appointment.
      </small>
      {preview}
    </form>
  );
}
