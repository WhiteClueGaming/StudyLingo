function escape(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(text) {
  let s = escape(text);
  s = s.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, (_, c) => `<strong>${c}</strong>`);
  s = s.replace(/\*([^*]+)\*/g, (_, c) => `<em>${c}</em>`);
  return s;
}

export function renderMarkdown(raw) {
  const lines = raw.split("\n");
  const out = [];
  let inList = false;

  for (const line of lines) {
    if (line.startsWith("### ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h3>${inline(line.slice(4))}</h3>`); }
    else if (line.startsWith("## ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h2>${inline(line.slice(3))}</h2>`); }
    else if (line.startsWith("# ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h1>${inline(line.slice(2))}</h1>`); }
    else if (line.startsWith("> ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<blockquote><p>${inline(line.slice(2))}</p></blockquote>`); }
    else if (/^[-*] /.test(line)) { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${inline(line.slice(2))}</li>`); }
    else if (/^\d+\. /.test(line)) { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${inline(line.replace(/^\d+\. /, ""))}</li>`); }
    else if (line.trim() === "") { if (inList) { out.push("</ul>"); inList = false; } out.push(""); }
    else { if (inList) { out.push("</ul>"); inList = false; } out.push(`<p>${inline(line)}</p>`); }
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}
