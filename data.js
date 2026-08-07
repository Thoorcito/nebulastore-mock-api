// data.js

// Filamentos disponibles en el catálogo
export const filamentsData = [
  {
    id: 'filament-1',
    name: 'PLA Galaxy Black',
    color: 'Negro',
    material: 'PLA',
    pricePerKg: 18990,
    stockStatus: 'IN_STOCK',
  },
  {
    id: 'filament-2',
    name: 'PETG Nebula Blue',
    color: 'Azul',
    material: 'PETG',
    pricePerKg: 24500,
    stockStatus: 'LOW_STOCK',
  },
  {
    id: 'filament-3',
    name: 'ABS Solar White',
    color: 'Blanco',
    material: 'ABS',
    pricePerKg: 21000,
    stockStatus: 'IN_STOCK',
  },
  {
    id: 'filament-4',
    name: 'TPU Comet Red',
    color: 'Rojo',
    material: 'TPU',
    pricePerKg: 32000,
    stockStatus: 'OUT_OF_STOCK',
  },
];

// Máquinas de impresión disponibles
export const machinesData = [
  {
    id: 'machine-1',
    name: 'Nebula One',
    status: 'AVAILABLE',
    printVolume: {
      maxX: 220,
      maxY: 220,
      maxZ: 250,
    },
  },
  {
    id: 'machine-2',
    name: 'Nebula Pro XL',
    status: 'AVAILABLE',
    printVolume: {
      maxX: 350,
      maxY: 350,
      maxZ: 400,
    },
  },
  {
    id: 'machine-3',
    name: 'Nebula Mini',
    status: 'BUSY',
    printVolume: {
      maxX: 120,
      maxY: 120,
      maxZ: 150,
    },
  },
];

// Pedidos existentes
export const ordersData = [
  {
    id: 'order-1',
    customerName: 'Camila Rojas',
    filamentId: 'filament-1',
    machineId: 'machine-1',
    dimensions: {
      x: 80,
      y: 60,
      z: 45,
    },
    quantity: 2,
    status: 'CONFIRMED',
  },
  {
    id: 'order-2',
    customerName: 'Diego Fuentes',
    filamentId: 'filament-2',
    machineId: 'machine-2',
    dimensions: {
      x: 150,
      y: 200,
      z: 90,
    },
    quantity: 1,
    status: 'PRINTING',
  },
  {
    id: 'order-3',
    customerName: 'Valentina Soto',
    filamentId: 'filament-3',
    machineId: 'machine-1',
    dimensions: {
      x: 40,
      y: 40,
      z: 100,
    },
    quantity: 5,
    status: 'PENDING',
  },
];
