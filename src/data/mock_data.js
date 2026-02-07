export const mockData = {
  clients: [
    { id: 1, name: "Ana López" },
    { id: 2, name: "Carlos Ruiz" },
    { id: 3, name: "Maria Garcia" },
  ],
  stylists: [
    { id: 1, name: "Juan Pérez", specialty: "Corte" },
    { id: 2, name: "Luisa Gómez", specialty: "Color" },
  ],
  appointments: [
    {
      id: 101,
      client_name: "Ana López",
      stylist_id: 1,
      start_time: "10:00",
      end_time: "11:00",
      service_type: "Corte",
      color_hex: "#3B82F6", // blue-500
    },
    {
      id: 102,
      client_name: "Carlos Ruiz",
      stylist_id: 2,
      start_time: "11:30",
      end_time: "13:30",
      service_type: "Color",
      color_hex: "#EC4899", // pink-500
    },
    {
      id: 103,
      client_name: "Maria Garcia",
      stylist_id: 1,
      start_time: "14:00",
      end_time: "15:00",
      service_type: "Tratamiento",
      color_hex: "#10B981", // green-500
    },
  ],
};
