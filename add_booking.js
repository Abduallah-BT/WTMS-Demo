document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const form = document.getElementById('bookingForm');

  // Populate selects
  const properties = DB.getAll('properties');
  const customers = DB.getAll('customers');

  const propSelect = document.getElementById('property');
  properties.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    propSelect.appendChild(opt);
  });

  const custSelect = document.getElementById('customer_id');
  customers.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name + ' - ' + (c.phone || '');
    custSelect.appendChild(opt);
  });

  function calculateNights() {
    const from = new Date(document.getElementById('check_in').value);
    const to = new Date(document.getElementById('check_out').value);
    if (from && to && to > from) {
      const nights = Math.floor((to - from) / (1000 * 60 * 60 * 24));
      document.getElementById('nights').value = nights;
      updateTotal();
    }
  }

  function refreshUnits() {
    const pid = propSelect.value;
    const from = document.getElementById('check_in').value;
    const to = document.getElementById('check_out').value;
    if (!pid || !from || !to) return;
    
    const res = DB.getUnitsByProperty(parseInt(pid), from, to);
    const unitsDiv = document.getElementById('unitsList');
    unitsDiv.innerHTML = '';
    if (res && res.units) {
      res.units.forEach(u => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'unit-item' + (u.booked ? ' occupied' : '');
        btn.textContent = u.number + ' - ' + (u.floor || 'أرضي');
        if (!u.booked) {
          btn.onclick = () => {
            document.getElementById('unit_id').value = u.id;
            document.getElementById('selectedUnit').textContent = 'الوحدة المختارة: ' + u.number;
            document.querySelectorAll('#unitsList .unit-item').forEach(el => el.style.opacity = '0.5');
            btn.style.opacity = '1';
          };
        }
        unitsDiv.appendChild(btn);
      });
    }
  }

  function updateTotal() {
    const nights = parseInt(document.getElementById('nights').value) || 0;
    const pricePerNight = parseFloat(document.getElementById('price_per_night').value) || 0;
    const baseSeats = parseInt(document.getElementById('base_seats').value) || 0;
    const extraSeats = parseInt(document.getElementById('extra_seats').value) || 0;
    const seatPrice = parseFloat(document.getElementById('seat_price').value) || 0;
    const tax = parseFloat(document.getElementById('tax').value) || 0;
    const paid = parseFloat(document.getElementById('paid').value) || 0;

    const baseTotal = nights * pricePerNight;
    const seatTotal = extraSeats * seatPrice;
    const subtotal = baseTotal + seatTotal;
    const taxAmount = subtotal * tax / 100;
    const total = subtotal + taxAmount;
    const remaining = total - paid;

    document.getElementById('total').value = total.toFixed(2);
    document.getElementById('remaining').value = remaining.toFixed(2);
  }

  propSelect.addEventListener('change', refreshUnits);
  document.getElementById('check_in').addEventListener('change', () => { calculateNights(); refreshUnits(); });
  document.getElementById('check_out').addEventListener('change', () => { calculateNights(); refreshUnits(); });
  document.getElementById('price_per_night').addEventListener('change', updateTotal);
  document.getElementById('tax').addEventListener('change', updateTotal);
  document.getElementById('extra_seats').addEventListener('change', updateTotal);
  document.getElementById('seat_price').addEventListener('change', updateTotal);
  document.getElementById('paid').addEventListener('change', updateTotal);

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const unitId = document.getElementById('unit_id').value;
    if (!unitId) return alert('اختر وحدة أولاً!');

    const data = {
      id: form.dataset.id || null,
      customer_id: parseInt(document.getElementById('customer_id').value),
      unit_id: parseInt(unitId),
      check_in: document.getElementById('check_in').value,
      check_out: document.getElementById('check_out').value,
      nights: parseInt(document.getElementById('nights').value) || 0,
      price_per_night: parseFloat(document.getElementById('price_per_night').value) || 0,
      base_seats: parseInt(document.getElementById('base_seats').value) || 0,
      extra_seats: parseInt(document.getElementById('extra_seats').value) || 0,
      seat_price: parseFloat(document.getElementById('seat_price').value) || 0,
      bus_name: document.getElementById('bus_name').value,
      seat_location: JSON.parse(document.getElementById('seat_location').value || '[]'),
      tax: parseFloat(document.getElementById('tax').value) || 0,
      total: parseFloat(document.getElementById('total').value) || 0,
      paid: parseFloat(document.getElementById('paid').value) || 0,
      remaining: parseFloat(document.getElementById('remaining').value) || 0,
      status: document.getElementById('status').value || 'مؤكد',
      receipt_number: 'REC-' + Date.now()
    };
    DB.save('bookings', data);
    alert('تم حفظ الحجز بنجاح');
    window.location.href = 'index.html';
  });

  if (id) {
    const booking = DB.getById('bookings', id);
    if (booking) {
      form.dataset.id = booking.id;
      document.getElementById('customer_id').value = booking.customer_id || '';
      document.getElementById('unit_id').value = booking.unit_id || '';
      document.getElementById('check_in').value = booking.check_in || '';
      document.getElementById('check_out').value = booking.check_out || '';
      document.getElementById('nights').value = booking.nights || '';
      document.getElementById('price_per_night').value = booking.price_per_night || '';
      document.getElementById('base_seats').value = booking.base_seats || '';
      document.getElementById('extra_seats').value = booking.extra_seats || '';
      document.getElementById('seat_price').value = booking.seat_price || '';
      document.getElementById('bus_name').value = booking.bus_name || '';
      document.getElementById('seat_location').value = JSON.stringify(booking.seat_location || []);
      document.getElementById('tax').value = booking.tax || '';
      document.getElementById('total').value = booking.total || '';
      document.getElementById('paid').value = booking.paid || '';
      document.getElementById('remaining').value = booking.remaining || '';
      document.getElementById('status').value = booking.status || '';
      document.getElementById('selectedUnit').textContent = 'الوحدة المختارة: ' + booking.unit_id;
    }
  }
});
