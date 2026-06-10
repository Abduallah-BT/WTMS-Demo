document.addEventListener("DOMContentLoaded", function() {
  const tbody = document.querySelector('#propertiesTable tbody');
  const properties = DB.getAll('properties');

  if (properties.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">لا يوجد عقارات</td></tr>';
    return;
  }

  properties.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${p.address || '-'}</td>
      <td>${p.property_type || '-'}</td>
      <td>${p.number_of_floors || '-'}</td>
      <td>
        <a href="property_form.html?id=${p.id}"><button class="btn edit">تعديل</button></a>
        <button class="btn delete" onclick="deleteProperty(${p.id})">حذف</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
});

function deleteProperty(id) {
  if (confirm('تأكيد حذف العقار؟')) {
    DB.delete('properties', id);
    window.location.reload();
  }
}
