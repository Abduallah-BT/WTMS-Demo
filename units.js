document.addEventListener('DOMContentLoaded', function() {
  const tbody = document.querySelector('#unitsTable tbody');
  const units = DB.getUnitsWithProperties();

  if (units.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">لا يوجد وحدات</td></tr>';
    return;
  }

  units.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${u.number}</td>
      <td>${u.property ? u.property.name : '-'}</td>
      <td>${u.floor}</td>
      <td>${u.capacity || '-'}</td>
      <td>${u.status || '-'}</td>
      <td>
        <a href="unit_form.html?id=${u.id}"><button class="btn edit">تعديل</button></a>
        <button class="btn delete" onclick="deleteUnit(${u.id})">حذف</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
});

function deleteUnit(id) {
  if (confirm('تأكيد حذف الوحدة؟')) {
    DB.delete('units', id);
    window.location.reload();
  }
}
