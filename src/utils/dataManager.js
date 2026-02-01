
const HOTELS = [
    { id: 'h1', name: 'Hotel Royal Palace' },
    { id: 'h2', name: 'Hotel Grand View' }
];

const generateRooms = () => {
    const rooms = [];

    // Hotel 1: 48 rooms (101-148)
    for (let i = 1; i <= 48; i++) {
        rooms.push({
            id: `h1-r${100 + i}`,
            hotelId: 'h1',
            number: `${100 + i}`,
            capacity: 3, // Default capacity
            guests: [],
            hasMattress: false,
        });
    }

    // Hotel 2: 10 rooms (201-210)
    for (let i = 1; i <= 10; i++) {
        rooms.push({
            id: `h2-r${200 + i}`,
            hotelId: 'h2',
            number: `${200 + i}`,
            capacity: 3,
            guests: [],
            hasMattress: false,
        });
    }

    return rooms;
};

const INITIAL_DATA = {
    hotels: HOTELS,
    rooms: generateRooms(),
    unassignedGuests: [
        { id: 'g1', name: 'Uncle Bob' },
        { id: 'g2', name: 'Aunt Alice' },
        { id: 'g3', name: 'Cousin Vinny' },
        { id: 'g4', name: 'Grandma' },
    ]
};

// Key for LocalStorage
const STORAGE_KEY = 'wedding-hotel-manager-v1';

export const loadData = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    return INITIAL_DATA;
};

export const saveData = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

/** Room status for color: green = empty, orange = partial, red = full */
export const getRoomStatus = (room) => {
  const count = room.guests?.length ?? 0;
  if (count === 0) return 'green';
  if (count >= room.capacity) return 'red';
  return 'orange';
};

// Helper for unique IDs
export const generateId = () => Math.random().toString(36).substr(2, 9);

