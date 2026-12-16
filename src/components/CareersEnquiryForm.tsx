import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { careersSchema, type CareersFormInput, type CareersFormValues } from "../schemas/careers";
import { submitLead } from "../services/leadService";

export function CareersEnquiryForm() {
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string }>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareersFormInput, undefined, CareersFormValues>({ resolver: zodResolver(careersSchema), defaultValues: { fax: "", consent: false } });

  const onSubmit = async (values: CareersFormValues) => {
    setStatus(undefined);
    if (values.fax) {
      setStatus({ kind: "success", message: "Thank you. Your enquiry has been received." });
      reset();
      return;
    }
    try {
      await submitLead({ ...values, customerCategory: "Other", serviceRequired: "Not sure yet" });
      setStatus({ kind: "success", message: "Thank you. Your enquiry has been sent to the TOZIVA Group team." });
      reset();
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <form className="contact-form careers-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-topline"><span>01</span><p>Introduce yourself</p><small>Required fields are marked *</small></div>
      <div className="form-grid">
        <label className="form-field"><span>Name <b>*</b></span><input autoComplete="name" aria-invalid={Boolean(errors.name)} {...register("name")} placeholder="Your name" />{errors.name && <span className="field-error" role="alert">{errors.name.message}</span>}</label>
        <label className="form-field"><span>Email <b>*</b></span><input type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} placeholder="you@company.com" />{errors.email && <span className="field-error" role="alert">{errors.email.message}</span>}</label>
        <label className="form-field form-field-wide"><span>Area of interest <b>*</b></span><select aria-invalid={Boolean(errors.area)} {...register("area")}><option value="">Select an area</option><option>Strategy & advisory</option><option>Venture building</option><option>Technology & operations</option><option>Other</option></select>{errors.area && <span className="field-error" role="alert">{errors.area.message}</span>}</label>
        <label className="form-field form-field-wide"><span>Tell us about your experience and interests <b>*</b></span><textarea rows={5} aria-invalid={Boolean(errors.message)} {...register("message")} placeholder="What kind of work would you like to contribute to?" />{errors.message && <span className="field-error" role="alert">{errors.message.message}</span>}</label>
      </div>
      <label className="consent-row"><input type="checkbox" aria-invalid={Boolean(errors.consent)} {...register("consent")} /><span>I agree that TOZIVA Group may use these details to respond. <b>*</b></span></label>
      {errors.consent && <span className="field-error" role="alert">{errors.consent.message}</span>}
      <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" {...register("fax")} /></label>
      <button className="button button-navy" type="submit" disabled={isSubmitting}>{isSubmitting ? <><LoaderCircle className="spin" size={17} /> Sending…</> : <>Send an enquiry <ArrowRight size={17} /></>}</button>
      <p className="form-footnote">We are not listing unconfirmed vacancies. This form is for an introductory enquiry, not an application to an open role. Details are shared with FormSubmit to deliver your message to TOZIVA Group by email.</p>
      {status && <p className={`form-status form-status-${status.kind}`} role={status.kind === "error" ? "alert" : "status"} aria-live="polite">{status.message}</p>}
    </form>
  );
}
