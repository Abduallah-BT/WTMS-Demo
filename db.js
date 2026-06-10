// Simulated DB using LocalStorage

const DB = {
  init: function() {
    if (!localStorage.getItem('wtms_initialized')) {
      localStorage.setItem('properties', JSON.stringify([
        { id: 1, name: "برج مكة 1", address: "مكة المكرمة", property_type: "شقة", number_of_floors: 5, status: "متاح" },
        { id: 2, name: "برج المدينة", address: "المدينة المنورة", property_type: "شقة", number_of_floors: 3, status: "متاح" }
      ]));

      localStorage.setItem('units', JSON.stringify([
        { id: 1, property_id: 1, floor: 0, number: "101", status: "فاضي", capacity: 4 },
        { id: 2, property_id: 1, floor: 0, number: "102", status: "محجوز", capacity: 2 },
        { id: 3, property_id: 1, floor: 1, number: "201", status: "فاضي", capacity: 5 },
        { id: 4, property_id: 2, floor: 0, number: "A1", status: "فاضي", capacity: 2 },
        { id: 5, property_id: 2, floor: 1, number: "B1", status: "فاضي", capacity: 4 }
      ]));

      localStorage.setItem('customers', JSON.stringify([
        { id: 1, name: "أحمد محمود", phone: "01012345678", national_id: "29901010101", notes: "" },
        { id: 2, name: "سارة كمال", phone: "01198765432", national_id: "29802020202", notes: "" }
      ]));

      localStorage.setItem('bookings', JSON.stringify([
        {
          id: 1,
          receipt_number: "REC-1",
          customer_id: 1,
          unit_id: 2,
          check_in: "2026-06-10",
          check_out: "2026-06-15",
          nights: 5,
          price_per_night: 500,
          base_seats: 0,
          extra_seats: 2,
          seat_price: 100,
          bus_name: "VIP Bus",
          seat_location: ["12", "13"],
          tax: 10,
          total: 2970,
          paid: 1000,
          remaining: 1970,
          status: "مؤكد"
        }
      ]));

      localStorage.setItem('wtms_initialized', 'true');
    }
  },

  _get: function(table) {
    return JSON.parse(localStorage.getItem(table) || "[]");
  },

  _set: function(table, data) {
    localStorage.setItem(table, JSON.stringify(data));
  },

  getAll: function(table) { return this._get(table); },
  getById: function(table, id) { return this._get(table).find(item => item.id == id); },
  save: function(table, item) {
    const data = this._get(table);
    if (item.id) {
      const idx = data.findIndex(i => i.id == item.id);
      if (idx !== -1) data[idx] = item;
      else data.push(item);
    } else {
      item.id = Date.now();
      data.push(item);
    }
    this._set(table, data);
    return item;
  },
  delete: function(table, id) {
    const data = this._get(table).filter(i => i.id != id);
    this._set(table, data);
  },

  getUnitsWithProperties: function() {
    const units = this.getAll('units');
    const props = this.getAll('properties');
    return units.map(u => {
      u.property = props.find(p => p.id == u.property_id);
      return u;
    });
  },

  getBookingsDetailed: function() {
    const bookings = this.getAll('bookings');
    const customers = this.getAll('customers');
    const units = this.getUnitsWithProperties();

    return bookings.map(b => {
      b.customer = customers.find(c => c.id == b.customer_id) || { name: 'غير معروف', phone: '' };
      b.unit = units.find(u => u.id == b.unit_id) || { number: 'غير معروف', property: { name: 'غير معروف' } };
      return b;
    });
  },

  getUnitsByProperty: function(propertyId, checkIn, checkOut) {
    const prop = this.getById('properties', propertyId);
    if (!prop) return { error: "عقار غير موجود" };

    const units = this.getAll('units').filter(u => u.property_id == propertyId);
    const bookings = this.getAll('bookings').filter(b => b.status === 'مؤكد');

    const bookedUnitIds = bookings.filter(b => {
      return (checkIn < b.check_out && checkOut > b.check_in);
    }).map(b => parseInt(b.unit_id));

    const enriched = units.map(u => ({
      ...u,
      property_name: prop.name,
      booked: bookedUnitIds.includes(parseInt(u.id)) || u.status === 'محجوز'
    }));

    return { property: prop, units: enriched };
  },

  getBlockedSeats: function(busName, checkIn, checkOut, excludeBookingId = null) {
    const bookings = this.getAll('bookings').filter(b => b.status === 'مؤكد' && b.bus_name === busName);
    
    let blocked = [];
    bookings.forEach(b => {
      if (excludeBookingId && b.id == excludeBookingId) return;
      if (checkIn < b.check_out && checkOut > b.check_in) {
        if (Array.isArray(b.seat_location)) {
          blocked.push(...b.seat_location);
        }
      }
    });
    return { booked: blocked };
  }
};

DB.init();
