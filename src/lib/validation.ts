/**
 * Real client-side document validation — the checks the live site claims
 * but does not visibly perform. Pure functions so the wizard can run them
 * in the browser and the API can re-run them server-side.
 */

export type CheckResult = { ok: boolean; issues: string[] };

const PASSPORT_RE = /^[A-PR-Za-pr-z][0-9]{7}$/; // Indian passport: letter + 7 digits

export function checkFileSize(file: File, maxMb = 5): CheckResult {
  const issues: string[] = [];
  if (file.size > maxMb * 1024 * 1024)
    issues.push(`File is ${(file.size / 1048576).toFixed(1)} MB — maximum is ${maxMb} MB.`);
  return { ok: issues.length === 0, issues };
}

export function checkFileType(file: File): CheckResult {
  const ok = ["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(file.type);
  return {
    ok,
    issues: ok ? [] : [`${file.name} is not a PDF, JPG, PNG or WEBP file.`],
  };
}

/** Photo must be close to 35×45 mm (≈0.78 aspect ratio w/h). */
export function checkPhotoDimensions(file: File): Promise<CheckResult> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const ratio = img.width / img.height;
      const issues: string[] = [];
      if (ratio < 0.65 || ratio > 0.9)
        issues.push(
          `Photo is ${img.width}×${img.height}px (ratio ${ratio.toFixed(2)}). Expected 35×45 mm — roughly ratio 0.78 (portrait).`,
        );
      if (img.width < 600 || img.height < 700)
        issues.push(`Photo resolution is too low (${img.width}×${img.height}px). Use at least 600×700px.`);
      resolve({ ok: issues.length === 0, issues });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ ok: false, issues: ["Could not read this image file — try a JPG or PNG."] });
    };
    img.src = url;
  });
}

export function checkPassportNumber(value: string): CheckResult {
  const v = value.trim().toUpperCase();
  if (!v) return { ok: false, issues: ["Passport number is required."] };
  if (!PASSPORT_RE.test(v))
    return {
      ok: false,
      issues: [`"${value}" is not a valid Indian passport number (one letter + 7 digits).`],
    };
  return { ok: true, issues: [] };
}

/** Passport must be valid ≥ 6 months from travel date. */
export function checkPassportExpiry(expiry: string, travelDate: string): CheckResult {
  const issues: string[] = [];
  if (!expiry) return { ok: false, issues: ["Passport expiry date is required."] };
  const exp = new Date(expiry);
  if (Number.isNaN(exp.getTime())) return { ok: false, issues: ["Passport expiry is not a valid date."] };
  // No travel date yet = nothing to compare against (the wizard requires one
  // before travellers are validated; also keeps render deterministic for SSR).
  if (!travelDate) return { ok: true, issues: [] };
  const travel = new Date(travelDate);
  const sixMonths = new Date(travel);
  sixMonths.setMonth(sixMonths.getMonth() + 6);
  if (exp < sixMonths)
    issues.push(
      `Passport expires ${expiry}, less than 6 months after your travel date. Renew before applying — this application would be rejected.`,
    );
  return { ok: issues.length === 0, issues };
}

export function checkNameMatchesPassport(formName: string, passportName: string): CheckResult {
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");
  const issues: string[] = [];
  if (!formName.trim()) issues.push("Traveller name is required.");
  else if (passportName && norm(formName) !== norm(passportName))
    issues.push(
      `Name on the form ("${formName}") does not match the passport ("${passportName}"). Visa forms must match the passport exactly.`,
    );
  return { ok: issues.length === 0, issues };
}
