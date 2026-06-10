document.addEventListener('DOMContentLoaded', function() {
  const properties = DB.getAll('properties');
  const units = DB.getAll('units');
  const customers = DB.getAll('customers');
  const bookings = DB.getBookingsDetailed();

  const totalRevenue = bookings.reduce((s, b) => s + (b.total || 0), 0);
  const totalPaid = bookings.reduce((s, b) => s + (b.paid || 0), 0);
  const totalRemaining = bookings.reduce((s, b) => s + (b.remaining || 0), 0);

  document.getElementById('stat-properties').textContent = properties.length;
  document.getElementById('stat-units').textContent = units.length;
  document.getElementById('stat-customers').textContent = customers.length;
  document.getElementById('stat-bookings').textContent = bookings.length;
  document.getElementById('stat-total').textContent = totalRevenue.toFixed(2) + ' ج.م';
  document.getElementById('stat-paid').textContent = totalPaid.toFixed(2) + ' ج.م';
  document.getElementById('stat-remaining').textContent = totalRemaining.toFixed(2) + ' ج.م';
});
