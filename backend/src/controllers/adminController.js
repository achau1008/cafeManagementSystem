const { users } = require("../data/users");

// GET /api/admin/dashboard
function getDashboard(req, res) {
  const countByRole = (role) =>
    users.filter((user) => user.role === role).length;

  res.status(200).json({
    message: `Welcome to the admin dashboard, ${req.user.name}!`,
    stats: {
      totalUsers: users.length,
      admins: countByRole("admin"),
      kitchenStaff: countByRole("kitchen"),
      customers: countByRole("customer"),
    },
  });
}

module.exports = { getDashboard };
