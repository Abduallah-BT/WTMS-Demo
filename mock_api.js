// Mock Data and Fake API Layer for WTMS Demo

const MockDB = {
  properties: [
    { id: 1, name: "برج مكة 1", number_of_floors: 5 },
    { id: 2, name: "برج المدينة", number_of_floors: 3 }
  ],
  
  units: [
    // Property 1 (برج مكة 1)
    { id: 1, property_id: 1, floor: 0, number: "101", status: "فاضي", capacity: 4 },
    { id: 2, property_id: 1, floor: 0, number: "102", status: "مؤجر", capacity: 2 },
    { id: 3, property_id: 1, floor: 1, number: "201", status: "فاضي", capacity: 5 },
    { id: 4, property_id: 1, floor: 1, number: "202", status: "فاضي", capacity: 4 },
    { id: 5, property_id: 1, floor: 2, number: "301", status: "صيانة", capacity: 3 },
    { id: 6, property_id: 1, floor: 2, number: "302", status: "فاضي", capacity: 6 },
    
    // Property 2 (برج المدينة)
    { id: 7, property_id: 2, floor: 0, number: "A1", status: "فاضي", capacity: 2 },
    { id: 8, property_id: 2, floor: 1, number: "B1", status: "فاضي", capacity: 4 },
    { id: 9, property_id: 2, floor: 1, number: "B2", status: "مؤجر", capacity: 4 }
  ],
  
  bookings: [
    {
      id: 101,
      receipt_number: "REC-2026-001",
      customer: "أحمد محمود",
      phone: "01012345678",
      property_name: "برج مكة 1",
      unit_number: "101",
      check_in: "2026-06-10",
      check_out: "2026-06-15",
      nights: 5,
      total: 2500,
      paid: 1000,
      remaining: 1500,
      bus_seats: ["12", "13"],
      status: "مؤكد"
    },
    {
      id: 102,
      receipt_number: "REC-2026-002",
      customer: "سارة كمال",
      phone: "01198765432",
      property_name: "برج المدينة",
      unit_number: "B1",
      check_in: "2026-06-12",
      check_out: "2026-06-20",
      nights: 8,
      total: 3200,
      paid: 3200,
      remaining: 0,
      bus_seats: ["1", "2", "3", "4"],
      status: "مؤكد"
    }
  ],
  
  blocked_seats: {
    // Key format: busName_checkIn_checkOut
    "VIP Bus_2026-06-10_2026-06-15": ["5", "6", "11", "12"],
    "Standard Bus_2026-06-12_2026-06-20": ["1", "2", "3", "4", "45", "46"]
  }
};

const MockAPI = {
  // Simulate GET /bookings/
  getBookings: function() {
    return new Promise(resolve => setTimeout(() => resolve(MockDB.bookings), 300));
  },
  
  // Simulate GET /api/get_units_by_property/
  getUnitsByProperty: function(propertyId, checkIn, checkOut) {
    return new Promise(resolve => {
      setTimeout(() => {
        const prop = MockDB.properties.find(p => p.id === parseInt(propertyId));
        if (!prop) {
          resolve({ error: "Property not found" });
          return;
        }
        
        const units = MockDB.units.filter(u => u.property_id === parseInt(propertyId));
        // Mock checking bookings for overlaps
        const overlappingBookings = MockDB.bookings.filter(b => 
          b.property_name === prop.name &&
          ((checkIn < b.check_out && checkOut > b.check_in))
        );
        
        const bookedUnitNumbers = overlappingBookings.map(b => b.unit_number);
        
        const enrichedUnits = units.map(u => ({
          ...u,
          property_name: prop.name,
          booked: bookedUnitNumbers.includes(u.number) || u.status !== 'فاضي'
        }));
        
        resolve({
          property: prop,
          units: enrichedUnits
        });
      }, 400);
    });
  },
  
  // Simulate GET /api/booked_seats/
  getBlockedSeats: function(busName, checkIn, checkOut) {
    return new Promise(resolve => {
      setTimeout(() => {
        const key = `${busName}_${checkIn}_${checkOut}`;
        // For demo purposes, we will roughly match
        const exactMatch = MockDB.blocked_seats[key];
        
        // If exact match not found, just return some random blocked seats if bus name is filled
        if (exactMatch) {
          resolve({ booked: exactMatch });
        } else if (busName && busName.toLowerCase().includes("vip")) {
          resolve({ booked: ["21", "22", "23", "24"] });
        } else if (busName) {
           resolve({ booked: ["7", "8"] });
        } else {
          resolve({ booked: [] });
        }
      }, 300);
    });
  }
};
