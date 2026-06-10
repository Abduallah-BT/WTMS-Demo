document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const form = document.getElementById('customerForm');

  if (id) {
    const customer = DB.getById('customers', id);
    if (customer) {
      document.getElementById('id_name').value = customer.name || '';
      document.getElementById('id_phone').value = customer.phone || '';
      document.getElementById('id_national_id').value = customer.national_id || '';
      document.getElementById('id_notes').value = customer.notes || '';
      form.dataset.id = customer.id;
    }
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
      id: form.dataset.id || null,
      name: document.getElementById('id_name').value,
      phone: document.getElementById('id_phone').value,
      national_id: document.getElementById('id_national_id').value,
      notes: document.getElementById('id_notes').value
    };
    DB.save('customers', data);
    alert('تم حفظ العميل بنجاح');
    window.location.href = 'customers.html';
  });
});
