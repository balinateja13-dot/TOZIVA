import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { services } from "../data/services";
import { contactBudgetRanges, contactSchema, type ContactFormInput, type ContactFormValues } from "../schemas/contact";
import { submitLead } from "../services/leadService";

type SubmissionState =
  | { kind: "idle"; message: "" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const categories = [
  "Founder or startup",
  "Small or medium business",
  "Established business",
  "Student or aspiring entrepreneur",
  "Other",
];

function FieldError({ message }: { message?: string }) {
  return message ? <span className="field-error" role="alert">{message}</span> : null;
}

export function ContactForm() {
  const [submission, setSubmission] = useState<SubmissionState>({ kind: "idle", message: "" });
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, undefined, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      website: "",
      customerCategory: undefined,
      serviceRequired: undefined,
      projectDescription: "",
      budgetRange: "",
      consent: false,
      fax: "",
    },
  });
  const selectedServiceTitle = watch("serviceRequired");
  const selectedService = services.find(service => service.title === selectedServiceTitle);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmission({ kind: "idle", message: "" });
    if (values.fax) {
      setSubmission({ kind: "success", message: "Thank you. Your enquiry has been received." });
      reset();
      return;
    }

    try {
      await submitLead(values);
      setSubmission({ kind: "success", message: "Thank you. Your enquiry has been sent to the TOZIVA Group team." });
      reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setSubmission({ kind: "error", message });
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-topline"><span>01</span><p>Your enquiry</p><small>Required fields are marked *</small></div>
      <div className="form-grid">
        <label className="form-field">
          <span>Name <b>*</b></span>
          <input autoComplete="name" aria-invalid={Boolean(errors.name)} {...register("name")} placeholder="Your name" />
          <FieldError message={errors.name?.message} />
        </label>
        <label className="form-field">
          <span>Email <b>*</b></span>
          <input type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} placeholder="you@company.com" />
          <FieldError message={errors.email?.message} />
        </label>
        <label className="form-field">
          <span>Company</span>
          <input autoComplete="organization" {...register("company")} placeholder="Your organization" />
          <FieldError message={errors.company?.message} />
        </label>
        <label className="form-field">
          <span>Website <small>(optional)</small></span>
          <input type="url" autoComplete="url" aria-invalid={Boolean(errors.website)} {...register("website")} placeholder="https://example.com" />
          <FieldError message={errors.website?.message} />
        </label>
        <label className="form-field">
          <span>I’m a… <b>*</b></span>
          <select aria-invalid={Boolean(errors.customerCategory)} {...register("customerCategory")}>
            <option value="">Select a category</option>
            {categories.map(category => <option key={category} value={category}>{category}</option>)}
          </select>
          <FieldError message={errors.customerCategory?.message} />
        </label>
        <label className="form-field">
          <span>Service required <b>*</b></span>
          <select aria-invalid={Boolean(errors.serviceRequired)} {...register("serviceRequired")}>
            <option value="">Select a service</option>
            {services.map(service => <option key={service.slug} value={service.title}>{service.title}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <FieldError message={errors.serviceRequired?.message} />
          {selectedService && (
            <div className="service-help" aria-live="polite">
              <p>{selectedService.shortDescription}</p>
              <strong>How we help</strong>
              <ul>
                {selectedService.capabilities.slice(0, 3).map(capability => <li key={capability}>{capability}</li>)}
              </ul>
            </div>
          )}
          {selectedServiceTitle === "Not sure yet" && (
            <div className="service-help" aria-live="polite">
              <p>Tell us about your goals and we’ll help identify the right service and next steps.</p>
            </div>
          )}
        </label>
        <label className="form-field form-field-wide">
          <span>Project description <b>*</b></span>
          <textarea rows={5} aria-invalid={Boolean(errors.projectDescription)} {...register("projectDescription")} placeholder="What are you building, changing or exploring?" />
          <FieldError message={errors.projectDescription?.message} />
        </label>
        <label className="form-field form-field-wide">
          <span>Budget range <small>(optional, INR ₹)</small></span>
          <select aria-invalid={Boolean(errors.budgetRange)} {...register("budgetRange")}>
            <option value="">Choose if you know</option>
            {contactBudgetRanges.map(budget => <option key={budget} value={budget}>{budget}</option>)}
          </select>
          <FieldError message={errors.budgetRange?.message} />
        </label>
      </div>
      <label className="consent-row">
        <input type="checkbox" aria-invalid={Boolean(errors.consent)} {...register("consent")} />
        <span>I agree that TOZIVA Group may use these details to respond to my enquiry. <b>*</b></span>
      </label>
      <FieldError message={errors.consent?.message} />
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input tabIndex={-1} autoComplete="off" {...register("fax")} />
      </label>
      <button className="button button-navy" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <><LoaderCircle className="spin" size={17} /> Sending…</> : <>Send enquiry <ArrowRight size={17} aria-hidden="true" /></>}
      </button>
      <p className="form-footnote">Your details are shared with FormSubmit to deliver this enquiry to TOZIVA Group by email and are used to respond to you.</p>
      {submission.message && (
        <p className={`form-status form-status-${submission.kind}`} role={submission.kind === "error" ? "alert" : "status"} aria-live="polite">
          {submission.message}
        </p>
      )}
    </form>
  );
}
