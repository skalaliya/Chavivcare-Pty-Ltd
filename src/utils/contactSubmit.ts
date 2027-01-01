export interface ContactEnquiryPayload {
  name: string;
  contactMethod: string;
  callerRole: string;
  helpTopic: string;
  message: string;
  privacyConsent: boolean;
}

export interface ContactSubmitResult {
  connected: boolean;
}

/**
 * Single entry point for submitting the ChavivCare contact form.
 *
 * WHERE TO CONNECT A BACKEND LATER:
 * Replace the return statement below with a POST request to your form
 * endpoint or server route, for example:
 *
 *   const response = await fetch('/api/contact', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   });
 *   if (!response.ok) {
 *     throw new Error('Submission failed');
 *   }
 *   return { connected: true };
 *
 * IMPORTANT: Until a backend is connected, this function intentionally does
 * not store, transmit or log any information typed into the form.
 */
export async function submitContactEnquiry(
  _payload: ContactEnquiryPayload
): Promise<ContactSubmitResult> {
  return { connected: false };
}
