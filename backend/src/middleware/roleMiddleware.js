// "Authorization" = checking WHAT you are allowed to do.
// Always use this AFTER authenticate, because it needs req.user.
//
// Usage: authorizeRoles("admin")  or  authorizeRoles("admin", "kitchen")
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Access denied. You do not have permission." });
    }
    next();
  };
}

module.exports = { authorizeRoles };
