export async function submitLead<T extends object>(values: T): Promise<void> {
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT?.trim();
  if (!endpoint) {
    throw new Error("The enquiry service is not configured yet. Please try again later.");
  }

  const target = new URL(endpoint, window.location.origin);
  const sameOrigin = target.origin === window.location.origin;
  const secureContext = target.protocol === "https:" || (sameOrigin && window.location.hostname === "localhost");
  if (!secureContext) {
    throw new Error("The enquiry endpoint must use HTTPS.");
  }

  const lead = Object.fromEntries(Object.entries(values).filter(([key]) => key !== "fax"));
  const response = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    credentials: "omit",
    body: JSON.stringify(lead),
  });

  if (!response.ok) {
    throw new Error(`The enquiry could not be submitted (HTTP ${response.status}). Please try again later.`);
  }
}
