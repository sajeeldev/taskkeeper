// Server-side Turnstile check, shared by the contact and apply forms. Only called when TURNSTILE_SECRET_KEY is set.

/** "ok" when Cloudflare accepts the token, "rejected" when it doesn't, "error" when the check couldn't run. */
export async function verifyTurnstile(
  secret: string,
  token: string,
  request: Request,
  log: string,
): Promise<"ok" | "rejected" | "error"> {
  try {
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret,
        response: token,
        // Vercel sets x-real-ip to the visitor's address.
        remoteip: request.headers.get("x-real-ip") ?? "",
      }),
    });
    const result = (await check.json()) as { success?: boolean; "error-codes"?: string[] };
    if (result.success) return "ok";
    console.warn(`${log}: turnstile rejected`, result["error-codes"]);
    return "rejected";
  } catch (err) {
    console.error(`${log}: turnstile request failed`, err);
    return "error";
  }
}
