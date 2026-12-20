// GET /api/kitchen/orders
// There is no real orders feature yet, so this returns sample data.
function getOrders(req, res) {
  const sampleOrders = [
    {
      id: 101,
      table: 4,
      items: ["Cappuccino", "Croissant"],
      status: "preparing",
    },
    { id: 102, table: 7, items: ["Iced Latte"], status: "pending" },
  ];

  res.status(200).json({
    message: `Kitchen orders for ${req.user.name}`,
    orders: sampleOrders,
  });
}

module.exports = { getOrders };
