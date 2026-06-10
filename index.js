document.addEventListener("DOMContentLoaded", function() {
  renderBookings();
});

function deleteBooking(id) {
  if (confirm("هل أنت متأكد من الحذف؟")) {
    DB.delete('bookings', id);
    renderBookings();
  }
}

function renderBookings() {
  const container = document.getElementById("bookingsContainer");
  const filterCustomer = document.getElementById("filterCustomer").value.toLowerCase();
  const filterPhone = document.getElementById("filterPhone").value;
  const filterUnit = document.getElementById("filterUnit").value;
  const filterProperty = document.getElementById("filterProperty").value.toLowerCase();
  
  const bookings = DB.getBookingsDetailed();
  
  const filtered = bookings.filter(b => {
    return (!filterCustomer || b.customer.name.toLowerCase().includes(filterCustomer)) &&
           (!filterPhone || b.customer.phone.includes(filterPhone)) &&
           (!filterUnit || b.unit.number.includes(filterUnit)) &&
           (!filterProperty || b.unit.property.name.toLowerCase().includes(filterProperty));
  });

  if (filtered.length === 0) {
    container.innerHTML = '<p style="text-align:center;">لا يوجد حجوزات حالياً</p>';
    return;
  }

  let html = '';
  filtered.forEach(b => {
    const seats = Array.isArray(b.seat_location) && b.seat_location.length > 0 ? b.seat_location.join(', ') : '-';
    
    html += `
    <div class="card booking-card">
      <div>
        <p><strong>رقم الإيصال:</strong> ${b.receipt_number || '-'}</p>
        <p><strong>العميل:</strong> ${b.customer.name}</p>
        <p><strong>رقم الهاتف:</strong> ${b.customer.phone}</p>
        <p><strong>الوحدة:</strong> ${b.unit.number}</p>
        <p><strong>العقار:</strong> ${b.unit.property.name}</p>
        <p><strong>تاريخ الدخول:</strong> ${b.check_in}</p>
        <p><strong>تاريخ الخروج:</strong> ${b.check_out}</p>
        <p><strong>عدد الليالي:</strong> ${b.nights}</p>
      </div>
      <div>
        <p><strong>سعر الرحلة:</strong> ${b.price_per_night}</p>
        <p><strong>الضريبة:</strong> ${b.tax}%</p>
        <p><strong>عدد كراسي الباص الأساسية:</strong> ${b.base_seats}</p>
        <p><strong>كراسي الباص الاضافيه:</strong> ${b.extra_seats}</p>
        <p><strong>سعر الكرسي:</strong> ${b.seat_price}</p>
        <p><strong>اسم الباص:</strong> ${b.bus_name || '-'}</p>
        <p><strong>كراسي الباص:</strong> ${seats}</p>
        <p><strong>الإجمالي:</strong> ${b.total}</p>
        <p><strong>المدفوع:</strong> ${b.paid}</p>
        <p><strong>المتبقي:</strong> ${b.remaining}</p>
        <p><strong>الحالة:</strong> ${b.status}</p>
      </div>
      <div class="booking-actions">
        <a href="add_booking.html?id=${b.id}"><button class="btn edit">تعديل</button></a>
        <button class="btn delete" onclick="deleteBooking(${b.id})">حذف</button>
      </div>
    </div>
    `;
  });
  container.innerHTML = html;
}
