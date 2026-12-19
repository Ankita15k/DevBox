import jwt from "jsonwebtoken";

export function getJwtSecret() {
  return process.env.JWT_SECRET || "devbox-local-dev-secret";
}

export function signAuthToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    getJwtSecret(),
    { expiresIn: "7d" }
  );
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.user = {
      id: String(payload.sub),
      email: String(payload.email),
      role: String(payload.role || "user"),
    };
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}
