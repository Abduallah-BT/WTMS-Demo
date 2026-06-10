document.addEventListener("DOMContentLoaded", function() {
  const table = document.getElementById("customersTable").getElementsByTagName('tbody')[0];
  const customers = DB.getAll('customers');
  
  if (customers.length === 0) {
    table.innerHTML = "<tr><td colspan='5' style='text-align:center;'>لا يوجد عملاء</td></tr>";
  } else {
    customers.forEach(c => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${c.name}</td>
        <td>${c.phone || '-'}</td>
        <td>${c.national_id || '-'}</td>
        <td>${c.notes || '-'}</td>
        <td>
          <a href="customer_form.html?id=${c.id}"><button class="btn edit">تعديل</button></a>
          <button class="btn delete" onclick="deleteCustomer(${c.id})">حذف</button>
        </td>
      `;
      table.appendChild(tr);
    });
  }
});

function deleteCustomer(id) {
  if (confirm("تأكيد الحذف؟")) {
    DB.delete('customers', id);
    window.location.reload();
  }
}
