const allowed = {
  priority: ["LOW", "MEDIUM", "HIGH"],
  status: ["OPEN", "IN_PROGRESS", "RESOLVED"],
  category: ["TECHNICAL", "BILLING", "GENERAL"],
};

export function validateTicket(req, res, next) {
  const body = req.body ?? {};
  const isUpdate = req.method === "PUT";
  const errors = [];

  for (const field of ["title", "description"]) {
    if (isUpdate && body[field] === undefined) continue;
    if (typeof body[field] !== "string" || !body[field].trim()) {
      errors.push(`${field} is required`);
    }
  }

  for (const [field, values] of Object.entries(allowed)) {
    const optional = isUpdate || field === "status";
    if (optional && body[field] === undefined) continue;
    if (!values.includes(body[field])) {
      errors.push(`${field} must be one of: ${values.join(", ")}`);
    }
  }

  if (errors.length) return res.status(400).json({ errors });
  next();
}