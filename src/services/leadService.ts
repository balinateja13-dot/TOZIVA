const LEAD_REQUEST_TIMEOUT_MS = 8_000;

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
  const name = typeof lead.name === "string" ? lead.name : "";
  const email = typeof lead.email === "string" ? lead.email : "";
  const payload = {
    ...lead,
    _subject: `New TOZIVA enquiry from ${name}`,
    ...(email ? { _replyto: email } : {}),
  };
  const body = new URLSearchParams(
    Object.entries(payload).map(([key, value]) => [key, String(value)]),
  );
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), LEAD_REQUEST_TIMEOUT_MS);

  try {
    let response: Response;
    try {
      response = await fetch(target, {
        method: "POST",
        headers: { Accept: "application/json" },
        credentials: "omit",
        body,
        signal: controller.signal,
      });
    } catch {
      if (controller.signal.aborted) {
        throw new Error("The email service took too long to respond. Your enquiry may still have been received; check before submitting again.");
      }
      throw new Error("The email service could not be reached. Check your connection and try again.");
    }

    if (!response.ok) {
      throw new Error(`The enquiry could not be submitted (HTTP ${response.status}). Please try again later.`);
    }

    let result: unknown;
    try {
      result = await response.json();
    } catch {
      if (controller.signal.aborted) {
        throw new Error("The email service took too long to respond. Your enquiry may still have been received; check before submitting again.");
      }
      throw new Error("The email service returned an invalid response. Please try again later.");
    }

    if (typeof result !== "object" || result === null) {
      throw new Error("The email service returned an invalid response. Please try again later.");
    }

    const responseBody = result as Record<string, unknown>;
    if (responseBody.success === false || typeof responseBody.error === "string") {
      const message = typeof responseBody.message === "string"
        ? responseBody.message
        : typeof responseBody.error === "string"
          ? responseBody.error
          : "The email service could not accept your enquiry.";
      throw new Error(message);
    }
  } finally {
    window.clearTimeout(timeoutId);
  }
}
