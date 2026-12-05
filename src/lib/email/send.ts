const env = {
  clientId: process.env.GMAIL_CLIENT_ID,
  clientSecret: process.env.GMAIL_CLIENT_SECRET,
  refreshToken: process.env.GMAIL_REFRESH_TOKEN,
  to: process.env.BUSINESS_NOTIFICATION_EMAIL,
  from: process.env.EMAIL_FROM_ADDRESS,
};

export const emailConfigured = Boolean(
  env.clientId && env.clientSecret && env.refreshToken && env.to && env.from,
);

type LeadNotice = {
  reference: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type DeliveryStage = "oauth_token_refresh" | "gmail_send";

export class EmailDeliveryError extends Error {
  constructor(
    readonly stage: DeliveryStage,
    readonly providerCode: string,
    readonly httpStatus?: number,
  ) {
    super(
      `${stage}: ${providerCode}${httpStatus ? ` (HTTP ${httpStatus})` : ""}`,
    );
    this.name = "EmailDeliveryError";
  }
}

function b64url(value: string) {
  return Buffer.from(value, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function providerCode(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as {
      error?:
        | string
        | {
            status?: string;
            errors?: { reason?: string }[];
          };
    };
    const error = payload.error;
    const code =
      typeof error === "string"
        ? error
        : error?.errors?.[0]?.reason || error?.status;
    return code && /^[A-Za-z0-9_.-]{1,80}$/.test(code)
      ? code
      : "provider_rejected_request";
  } catch {
    return "provider_rejected_request";
  }
}

async function request(
  stage: DeliveryStage,
  input: RequestInfo | URL,
  init: RequestInit,
) {
  try {
    return await fetch(input, init);
  } catch (error) {
    const code =
      error instanceof Error && error.name === "TimeoutError"
        ? "timeout"
        : "network_error";
    throw new EmailDeliveryError(stage, code);
  }
}

export async function sendLeadNotification(lead: LeadNotice) {
  if (!emailConfigured) {
    throw new EmailDeliveryError("oauth_token_refresh", "missing_configuration");
  }

  const form = new URLSearchParams({
    client_id: env.clientId!,
    client_secret: env.clientSecret!,
    refresh_token: env.refreshToken!,
    grant_type: "refresh_token",
  });
  const tokenResponse = await request(
    "oauth_token_refresh",
    "https://oauth2.googleapis.com/token",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!tokenResponse.ok) {
    throw new EmailDeliveryError(
      "oauth_token_refresh",
      await providerCode(tokenResponse),
      tokenResponse.status,
    );
  }

  const token = (await tokenResponse.json()) as { access_token?: string };
  if (!token.access_token) {
    throw new EmailDeliveryError(
      "oauth_token_refresh",
      "missing_access_token",
    );
  }

  const safeHeader = (value: string) => value.replace(/[\r\n]/g, " ");
  const subject = `New enquiry ${safeHeader(lead.reference)} - Dhruv Finserve`;
  const body = [
    `Reference: ${lead.reference}`,
    `Name: ${safeHeader(lead.name)}`,
    `Phone: ${safeHeader(lead.phone)}`,
    `Email: ${safeHeader(lead.email)}`,
    `Service: ${lead.service.replaceAll("_", " ")}`,
    "",
    "Message:",
    lead.message,
    "",
    "Please review this enquiry in the admin portal.",
  ].join("\r\n");
  const mime = [
    `From: ${safeHeader(env.from!)}`,
    `To: ${safeHeader(env.to!)}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "",
    body,
  ].join("\r\n");

  const response = await request(
    "gmail_send",
    "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token.access_token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ raw: b64url(mime) }),
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    throw new EmailDeliveryError(
      "gmail_send",
      await providerCode(response),
      response.status,
    );
  }
}
