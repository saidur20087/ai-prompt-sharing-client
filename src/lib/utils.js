export function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export const initials = (name = "") => {
  const safeName = typeof name === "string" ? name : "";
  return (
    safeName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "U"
  );
};

// only allow in-app paths (stops open-redirect through ?redirect=)
export const safePath = (p, fallback = "/") =>
  typeof p === "string" && p.startsWith("/") && !p.startsWith("//") ? p : fallback;

export const loginUrl = (to) => `/auth/login?redirect=${encodeURIComponent(to)}`;

// a stable hue per string, used for thumbnail fallbacks
export function hueFrom(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
  return h;
}
