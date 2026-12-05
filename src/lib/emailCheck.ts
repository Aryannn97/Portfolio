import { resolve4, resolve6, resolveMx } from "node:dns/promises";
import disposableList from "disposable-email-domains";
import wildcardList from "disposable-email-domains/wildcard.json";

/** ~120K throwaway-inbox domains (temp-mail, Mailinator, Maildrop…), community-maintained. */
const DISPOSABLE = new Set<string>(disposableList as string[]);
/** Services that hand out random subdomains (e.g. anything.33mail.com). */
const DISPOSABLE_WILDCARD = wildcardList as string[];

/** Free personal mailbox providers: allowed, but tagged "Personal" instead of "Company". */
const PERSONAL = new Set([
  "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "live.com", "msn.com",
  "yahoo.com", "ymail.com", "rocketmail.com", "icloud.com", "me.com", "mac.com",
  "aol.com", "proton.me", "protonmail.com", "pm.me", "gmx.com", "gmx.net", "mail.com",
  "zoho.com", "zohomail.com", "yandex.com", "yandex.ru", "fastmail.com", "hey.com",
  "tutanota.com", "tuta.io", "qq.com", "163.com", "126.com", "rediffmail.com",
  "hotmail.co.uk", "yahoo.co.in", "yahoo.co.uk", "outlook.in", "live.in",
]);

/** Common misspellings of big providers: these domains exist (typo-squatters), so DNS alone won't catch them. */
const TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gamil.com": "gmail.com",
  "gnail.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gmaill.com": "gmail.com",
  "gmail.cm": "gmail.com", "gmali.com": "gmail.com", "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com",
  "hotmail.co": "hotmail.com", "outlok.com": "outlook.com", "outllook.com": "outlook.com", "outlook.co": "outlook.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.co": "yahoo.com", "icloud.co": "icloud.com", "iclod.com": "icloud.com",
};

export type EmailVerdict =
  | { ok: true; kind: "company" | "personal"; domain: string }
  | { ok: false; reason: "invalid" | "disposable" | "no-domain"; message: string };

const FORMAT = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

function isDisposable(domain: string) {
  // Check the domain and every parent (mx.sub.mailinator.com → mailinator.com).
  const parts = domain.split(".");
  for (let i = 0; i < parts.length - 1; i++) {
    const d = parts.slice(i).join(".");
    if (DISPOSABLE.has(d)) return true;
    if (i > 0 && DISPOSABLE_WILDCARD.includes(d)) return true;
  }
  return false;
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

/**
 * Can this domain receive mail? MX first; a plain A/AAAA record also counts (valid per
 * the email standard, and some small startup domains are set up that way).
 * Returns "unknown" on DNS trouble so a slow lookup never blocks a real sender.
 */
async function domainReceivesMail(domain: string): Promise<"yes" | "no" | "unknown"> {
  const missing = (e: unknown) => ["ENOTFOUND", "ENODATA", "ESERVFAIL", "ENONAME"].includes((e as { code?: string })?.code ?? "");
  try {
    const mx = await withTimeout(resolveMx(domain), 3000);
    if (mx.some((r) => r.exchange && r.exchange !== ".")) return "yes";
  } catch (e) {
    if (!missing(e)) return "unknown";
  }
  for (const lookup of [resolve4, resolve6]) {
    try {
      if ((await withTimeout(lookup(domain), 3000)).length) return "yes";
    } catch (e) {
      if (!missing(e)) return "unknown";
    }
  }
  return "no";
}

export async function checkEmail(raw: string): Promise<EmailVerdict> {
  const email = raw.trim().toLowerCase();
  if (email.length > 254 || !FORMAT.test(email)) {
    return { ok: false, reason: "invalid", message: "Please enter a valid email address." };
  }
  const domain = email.split("@")[1];
  if (TYPOS[domain]) {
    return { ok: false, reason: "invalid", message: `Did you mean ${email.split("@")[0]}@${TYPOS[domain]}?` };
  }
  if (PERSONAL.has(domain)) return { ok: true, kind: "personal", domain };
  if (isDisposable(domain)) {
    return { ok: false, reason: "disposable", message: "Temporary or disposable emails aren't accepted. Please use a permanent email so Aryan can reply." };
  }
  if ((await domainReceivesMail(domain)) === "no") {
    return { ok: false, reason: "no-domain", message: `"${domain}" doesn't seem to accept email. Please check for a typo.` };
  }
  return { ok: true, kind: "company", domain };
}
