document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const form = document.getElementById('propertyForm');

  if (id) {
    const p = DB.getById('properties', id);
    if (p) {
      document.getElementById('id_name').value = p.name || '';
      document.getElementById('id_address').value = p.address || '';
      document.getElementById('id_property_type').value = p.property_type || '';
      document.getElementById('id_number_of_floors').value = p.number_of_floors || '';
      form.dataset.id = p.id;
    }
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
      id: form.dataset.id || null,
      name: document.getElementById('id_name').value,
      address: document.getElementById('id_address').value,
      property_type: document.getElementById('id_property_type').value,
      number_of_floors: parseInt(document.getElementById('id_number_of_floors').value) || 0,
      status: 'متاح'
    };
    DB.save('properties', data);
    alert('تم حفظ العقار بنجاح');
    window.location.href = 'properties.html';
  });
});
