document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const form = document.getElementById('unitForm');

  const properties = DB.getAll('properties');
  const propertySelect = document.getElementById('id_property_id');
  properties.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    propertySelect.appendChild(opt);
  });

  if (id) {
    const u = DB.getById('units', id);
    if (u) {
      document.getElementById('id_number').value = u.number || '';
      document.getElementById('id_property_id').value = u.property_id || '';
      document.getElementById('id_floor').value = u.floor || '';
      document.getElementById('id_capacity').value = u.capacity || '';
      document.getElementById('id_status').value = u.status || '';
      form.dataset.id = u.id;
    }
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
      id: form.dataset.id || null,
      number: document.getElementById('id_number').value,
      property_id: parseInt(document.getElementById('id_property_id').value),
      floor: parseInt(document.getElementById('id_floor').value) || 0,
      capacity: parseInt(document.getElementById('id_capacity').value) || 1,
      status: document.getElementById('id_status').value
    };
    DB.save('units', data);
    alert('تم حفظ الوحدة بنجاح');
    window.location.href = 'units.html';
  });
});
