"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import CircularProgress from "@mui/material/CircularProgress";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Link from "next/link";
import SendRounded from "@mui/icons-material/SendRounded";
import { services } from "@/lib/services";

type EnquiryValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  preferredContact: string;
  message: string;
  consent: boolean;
};

type EnquiryField = keyof EnquiryValues;

const serviceOptions = services.map((service) => ({ value: service.slug.replaceAll("-", "_"), label: service.title }));
const initialValues: EnquiryValues = {
  name: "",
  phone: "",
  email: "",
  service: serviceOptions[0]?.value ?? "other",
  preferredContact: "phone",
  message: "",
  consent: false,
};

function validate(values: EnquiryValues): Partial<Record<EnquiryField, string>> {
  const errors: Partial<Record<EnquiryField, string>> = {};
  if (values.name.trim().length < 2 || values.name.trim().length > 120) errors.name = "Enter your name (2–120 characters).";
  if (!/^(?:\+?91[\s-]?)?[6-9]\d{9}$/.test(values.phone.trim())) errors.phone = "Enter a valid Indian mobile number.";
  if (values.email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!serviceOptions.some((service) => service.value === values.service) && values.service !== "other") errors.service = "Select a service.";
  if (values.message.trim().length < 4 || values.message.trim().length > 2000) errors.message = "Enter a message (4–2,000 characters).";
  if (!values.consent) errors.consent = "Please agree to be contacted about this enquiry.";
  return errors;
}

export function EnquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [reference, setReference] = useState("");
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const errors = useMemo(() => validate(values), [values]);
  const isFormValid = Object.keys(errors).length === 0;

  function updateField(field: EnquiryField, value: string | boolean) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function onChange(field: Exclude<EnquiryField, "consent">) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => updateField(field, event.target.value);
  }

  function onBlur(field: EnquiryField) {
    return () => setTouched((current) => ({ ...current, [field]: true }));
  }

  function fieldError(field: EnquiryField) {
    return touched[field] ? errors[field] : undefined;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, phone: true, email: true, service: true, preferredContact: true, message: true, consent: true });
    if (!isFormValid) return;

    setState("sending");
    const form = event.currentTarget;
    const data = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      service: values.service,
      preferredContact: values.preferredContact,
      message: values.message.trim(),
      consent: values.consent ? "yes" : "",
      website: new FormData(form).get("website")?.toString() ?? "",
    };

    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error("Enquiry could not be submitted");
      setReference(result.reference);
      setState("success");
      setValues(initialValues);
      setTouched({});
    } catch {
      setState("error");
    }
  }

  if (state === "success") return <Alert role="status" severity="success" variant="outlined" className="form-success"><strong>Thank you. Your enquiry is with us.</strong><p>Reference: <strong>{reference}</strong>. We&apos;ll be in touch using your preferred contact method.</p></Alert>;

  return <form onSubmit={submit} className="enquiry-form" noValidate>
    <TextField id="name" name="name" aria-label="Your name" autoComplete="name" required fullWidth value={values.name} onChange={onChange("name")} onBlur={onBlur("name")} error={Boolean(fieldError("name"))} helperText={fieldError("name") || " "} slotProps={{ htmlInput: { maxLength: 120 } }} placeholder="Your name *"/>
    <div className="form-two-column">
      <TextField id="phone" name="phone" aria-label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" required fullWidth value={values.phone} onChange={onChange("phone")} onBlur={onBlur("phone")} error={Boolean(fieldError("phone"))} helperText={fieldError("phone") || " "} slotProps={{ htmlInput: { maxLength: 20 } }} placeholder="Mobile number *"/>
      <TextField id="email" name="email" aria-label="Email address" type="email" autoComplete="email" required fullWidth value={values.email} onChange={onChange("email")} onBlur={onBlur("email")} error={Boolean(fieldError("email"))} helperText={fieldError("email") || " "} slotProps={{ htmlInput: { maxLength: 254 } }} placeholder="Email address *"/>
    </div>
    <div className="form-two-column">
      <TextField id="service" name="service" aria-label="I'm interested in" select required fullWidth value={values.service} onChange={onChange("service")} onBlur={onBlur("service")} error={Boolean(fieldError("service"))} helperText={fieldError("service") || " "}>
        {serviceOptions.map((service) => <MenuItem key={service.value} value={service.value}>{service.label}</MenuItem>)}
        <MenuItem value="other">Other enquiry</MenuItem>
      </TextField>
      <TextField id="preferredContact" name="preferredContact" aria-label="Preferred contact" select fullWidth value={values.preferredContact} onChange={onChange("preferredContact")} onBlur={onBlur("preferredContact")} helperText=" ">
        <MenuItem value="phone">Phone</MenuItem><MenuItem value="email">Email</MenuItem><MenuItem value="whatsapp">WhatsApp</MenuItem>
      </TextField>
    </div>
    <TextField id="message" name="message" aria-label="How can we help?" multiline minRows={4} required fullWidth value={values.message} onChange={onChange("message")} onBlur={onBlur("message")} error={Boolean(fieldError("message"))} helperText={fieldError("message") || " "} slotProps={{ htmlInput: { maxLength: 2000 } }} placeholder="How can we help? *"/>
    <div className="consent-field"><FormControlLabel className="consent-check" control={<Checkbox name="consent" value="yes" required checked={values.consent} onChange={(event) => updateField("consent", event.target.checked)} onBlur={onBlur("consent")}/>} label={<span>I agree to be contacted about this enquiry and have read the <Link href="/privacy">privacy policy</Link>. *</span>}/>{fieldError("consent") && <FormHelperText error className="enquiry-field-error">{fieldError("consent")}</FormHelperText>}</div>
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot"/>
    <Button className="enquiry-submit" type="submit" variant="contained" color="primary" disabled={state === "sending"} startIcon={state === "sending" ? <CircularProgress size={16} color="inherit"/> : <SendRounded/>}>{state === "sending" ? "Sending..." : "Send enquiry"}</Button>
    {state === "error" && <Alert role="alert" severity="error" variant="outlined">We couldn&apos;t submit that just now. Please try again in a moment.</Alert>}
    <p className="form-privacy-note">Please do not submit Aadhaar, PAN, bank details, account credentials, or sensitive financial documents.</p>
  </form>;
}
