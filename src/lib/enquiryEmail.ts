import { SITE_URL } from "./content";

/**
 * The email the team gets for each website enquiry. Tables and inline styles,
 * because email apps ignore most modern CSS. Everything a visitor typed goes
 * through escape() before it reaches the HTML.
 */

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  page: string;
  message: string;
};

const LOGO = `${SITE_URL}/_next/image?url=%2Flogo-icon.png&w=96&q=75`;
const FONT = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Digits for a wa.me link, or "" when it doesn't look like a full number. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  // South African numbers are usually typed as 082 000 0000.
  if (/^0\d{9}$/.test(digits)) return `27${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : "";
}

function button(label: string, href: string, background: string, color: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:0 8px 10px 0;"><tr><td bgcolor="${background}" style="border-radius:8px;background:${background};"><a href="${escape(href)}" target="_blank" style="${FONT}display:inline-block;padding:13px 22px;font-size:15px;font-weight:700;line-height:20px;color:${color};text-decoration:none;">${label}</a></td></tr></table>`;
}

export function enquirySubject({ name, service }: Enquiry): string {
  return `New enquiry${service ? `: ${service}` : ""} - ${name}`;
}

const details = (enquiry: Enquiry) =>
  [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Business", enquiry.businessName],
    ["Service", enquiry.service],
    ["Sent from", enquiry.page],
  ].filter(([, value]) => value);

/** For email apps that don't show HTML. */
export function enquiryText(enquiry: Enquiry): string {
  return `${details(enquiry).map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${enquiry.message}\n`;
}

export function enquiryHtml(enquiry: Enquiry): string {
  const firstName = enquiry.name.split(" ")[0];
  const whatsapp = whatsappNumber(enquiry.phone);
  const replyHref = `mailto:${encodeURIComponent(enquiry.email)}?subject=${encodeURIComponent(
    `Re: Your enquiry to AfriConnect${enquiry.service ? ` (${enquiry.service})` : ""}`,
  )}&body=${encodeURIComponent(`Hi ${firstName},\n\nThank you for getting in touch with AfriConnect.\n\n`)}`;
  const whatsappHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Hi ${firstName}, this is AfriConnect. Thank you for your enquiry.`,
  )}`;

  const rows = details(enquiry)
    .map(
      ([label, value], index) =>
        `<tr><td valign="top" width="96" style="${FONT}padding:12px 12px 12px 0;font-size:13px;line-height:20px;color:#6B7177;${index ? "border-top:1px solid #E6E8E1;" : ""}">${label}</td><td valign="top" style="${FONT}padding:12px 0;font-size:15px;line-height:20px;font-weight:600;color:#1A1C1F;word-break:break-word;${index ? "border-top:1px solid #E6E8E1;" : ""}">${escape(value)}</td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape(enquirySubject(enquiry))}</title>
</head>
<body style="margin:0;padding:0;background:#F1F2ED;">
<div style="display:none;max-height:0;overflow:hidden;">${escape(enquiry.message.replace(/\s+/g, " ").slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F1F2ED" style="background:#F1F2ED;">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;">
<tr><td bgcolor="#A3D955" height="5" style="height:5px;line-height:5px;font-size:0;background:#A3D955;">&nbsp;</td></tr>
<tr><td style="padding:20px 28px;border-bottom:1px solid #E6E8E1;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding-right:8px;"><img src="${LOGO}" width="48" height="48" alt="" style="display:block;border:0;"></td>
<td style="${FONT}font-size:17px;line-height:20px;font-weight:800;letter-spacing:.6px;color:#34373B;"><span style="color:#8FC93A;">AFRI</span>CONNECT<br><span style="font-size:9px;line-height:13px;font-weight:600;letter-spacing:3px;color:#6B7177;">SOLUTIONS</span></td>
</tr></table>
</td></tr>
<tr><td style="padding:28px 28px 8px;">
<p style="${FONT}margin:0 0 8px;font-size:13px;line-height:18px;font-weight:700;color:#5E7327;">New website enquiry</p>
<h1 style="${FONT}margin:0;font-size:26px;line-height:32px;font-weight:800;color:#1A1C1F;">${escape(enquiry.name)}${enquiry.service ? ` needs help with ${escape(enquiry.service)}` : " got in touch"}</h1>
</td></tr>
<tr><td style="padding:16px 28px 4px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="#F6F8EF" style="${FONT}padding:18px 20px;background:#F6F8EF;border-left:4px solid #A3D955;font-size:16px;line-height:26px;color:#1A1C1F;word-break:break-word;">${escape(enquiry.message).replace(/\r?\n/g, "<br>")}</td>
</tr></table>
</td></tr>
<tr><td style="padding:22px 28px 10px;">${button(`Reply to ${escape(firstName)}`, replyHref, "#23262A", "#FFFFFF")}${whatsapp ? button("WhatsApp", whatsappHref, "#A3D955", "#1A1C1F") : ""}</td></tr>
<tr><td style="padding:6px 28px 24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>
</td></tr>
<tr><td bgcolor="#23262A" style="${FONT}padding:18px 28px;background:#23262A;font-size:12px;line-height:18px;color:#B9BDC1;">Sent from the enquiry form on africonnectsolutions.co.za.</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
