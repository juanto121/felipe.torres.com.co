export type ContactPayload = {
  name?: string;
  email?: string;
  message: string;
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

/**
 * POST the visitor's message to the backend.
 * Throws on network failure or non-2xx response so callers can show an error state.
 */
export async function sendContact(payload: ContactPayload): Promise<void> {
  if (!BASE_URL) {
    throw new Error("Contact API is not configured yet.");
  }

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Couldn't reach the server — please try again later.");
  }

  if (!res.ok) {
    throw new Error(
      res.status === 422
        ? "That message doesn't look right — mind rephrasing?"
        : "Something went wrong on our end. Please try again.",
    );
  }
}
