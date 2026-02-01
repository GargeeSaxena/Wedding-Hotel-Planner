import React, { useState, useEffect } from 'react';
import { DndContext, DragOverlay, closestCorners, useDroppable } from '@hello-pangea/dnd';
import { loadData, saveData } from './utils/dataManager';
import RoomCard from './components/RoomCard';
import RoomEditModal from './components/RoomEditModal';
import GuestItem from './components/GuestItem';

const UnassignedZone = ({ guests }) => {
  const { setNodeRef } = useDroppable({ id: 'unassigned-zone' });

  return (
    <div
      ref={setNodeRef}
      className="bg-slate-100 p-4 rounded-xl border-2 border-dashed border-slate-300 min-h-[120px]"
    >
      {guests.length === 0 ? (
        <p className="text-slate-500 text-sm text-center py-4">Drag guests here to unassign</p>
      ) : (
        guests.map((guest) => <GuestItem key={guest.id} guest={guest} />)
      )}
    </div>
  );
};

function App() {
  const [data, setData] = useState(loadData());
  const [activeId, setActiveId] = useState(null);
  const [editingRoom, setEditingRoom] = useState(null);
  const [guestListOpen, setGuestListOpen] = useState(false);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const handleDragStart = (event) => setActiveId(event.active.id);
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const guestId = String(active.id);
    const roomId = over.id;

    let guest = data.unassignedGuests.find((g) => g.id === guestId);
    let currentRoomId = null;
    if (!guest) {
      for (const room of data.rooms) {
        const found = room.guests.find((g) => g.id === guestId);
        if (found) {
          guest = found;
          currentRoomId = room.id;
          break;
        }
      }
    }
    if (!guest || currentRoomId === roomId) return;

    const newData = JSON.parse(JSON.stringify(data));

    if (currentRoomId) {
      const sourceRoom = newData.rooms.find((r) => r.id === currentRoomId);
      sourceRoom.guests = sourceRoom.guests.filter((g) => g.id !== guestId);
    } else {
      newData.unassignedGuests = newData.unassignedGuests.filter((g) => g.id !== guestId);
    }

    if (roomId === 'unassigned-zone') {
      guest.assignedRoomId = null;
      newData.unassignedGuests.push(guest);
    } else {
      const destRoom = newData.rooms.find((r) => r.id === roomId);
      if (destRoom) {
        guest.assignedRoomId = destRoom.id;
        destRoom.guests.push(guest);
      }
    }
    setData(newData);
  };

  const handleRemoveGuest = (guestId, roomId) => {
    setData((prev) => {
      const newData = JSON.parse(JSON.stringify(prev));
      const room = newData.rooms.find((r) => r.id === roomId);
      if (!room) return prev;
      const guest = room.guests.find((g) => g.id === guestId);
      if (!guest) return prev;
      room.guests = room.guests.filter((g) => g.id !== guestId);
      guest.assignedRoomId = null;
      newData.unassignedGuests.push(guest);
      return newData;
    });
  };

  const handleSaveRoom = (updatedRoom) => {
    setData((prev) => {
      const newData = JSON.parse(JSON.stringify(prev));
      const r = newData.rooms.find((x) => x.id === updatedRoom.id);
      if (r) {
        r.capacity = updatedRoom.capacity;
        r.hasMattress = updatedRoom.hasMattress;
      }
      return newData;
    });
    setEditingRoom(null);
  };

  const getGuestById = (id) => {
    let g = data.unassignedGuests.find((x) => x.id === id);
    if (g) return g;
    for (const room of data.rooms) {
      g = room.guests.find((x) => x.id === id);
      if (g) return g;
    }
    return null;
  };

  const activeGuest = activeId ? getGuestById(activeId) : null;
  const unassignedCount = data.unassignedGuests.length;

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
      <div className="min-h-screen bg-slate-100 pb-8">
        {/* Header - mobile friendly */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm px-4 py-3 safe-area-top">
          <h1 className="text-xl font-bold text-slate-800">Wedding Hotel Manager</h1>
          <p className="text-slate-500 text-sm mt-0.5">~200 guests · 2 hotels · 58 rooms</p>
          <div className="flex gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400 border border-red-600" /> Full
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-orange-400 border border-orange-600" /> Partial
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-green-400 border border-green-600" /> Empty
            </span>
          </div>
        </header>

        <main className="p-4 max-w-6xl mx-auto">
          {/* Guest list toggle on mobile */}
          <section className="mb-6">
            <button
              type="button"
              onClick={() => setGuestListOpen(!guestListOpen)}
              className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-slate-200 text-left"
            >
              <span className="font-semibold text-slate-800">Guest list & unassigned</span>
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                {unassignedCount} unassigned
              </span>
            </button>
            {(guestListOpen || unassignedCount > 0) && (
              <div className="mt-4 p-4 bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="Add guest name, then press Enter"
                    className="flex-1 border border-slate-300 rounded-lg px-4 py-3 text-base"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value.trim()) {
                        const name = e.target.value.trim();
                        setData((prev) => ({
                          ...prev,
                          unassignedGuests: [
                            { id: `g-${Date.now()}`, name },
                            ...prev.unassignedGuests,
                          ],
                        }));
                        e.target.value = '';
                      }
                    }}
                  />
                </div>
                <UnassignedZone guests={data.unassignedGuests} />
                <p className="text-slate-500 text-sm mt-4">
                  Drag a guest onto a room to assign. Drag back here to unassign. Tap the gear on a room to set size and mattress.
                </p>
              </div>
            )}
          </section>

          {/* Hotels and rooms */}
          {data.hotels.map((hotel) => (
            <section key={hotel.id} className="mb-8">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-200">
                {hotel.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {data.rooms
                  .filter((r) => r.hotelId === hotel.id)
                  .map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      guests={room.guests}
                      onRemoveGuest={handleRemoveGuest}
                      onEditRoom={setEditingRoom}
                    />
                  ))}
              </div>
            </section>
          ))}
        </main>

        {editingRoom && (
          <RoomEditModal
            room={editingRoom}
            onSave={handleSaveRoom}
            onClose={() => setEditingRoom(null)}
          />
        )}

        <DragOverlay>
          {activeGuest ? (
            <div className="opacity-90 scale-105">
              <GuestItem guest={activeGuest} />
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}

export default App;
