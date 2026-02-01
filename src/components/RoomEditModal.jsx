import React, { useState } from 'react';
import { X, Users, BedDouble } from 'lucide-react';

/**
 * Simple popup to edit a room: capacity (room size) and extra mattress.
 */
const RoomEditModal = ({ room, onSave, onClose }) => {
  const [capacity, setCapacity] = useState(room.capacity);
  const [hasMattress, setHasMattress] = useState(room.hasMattress);

  const handleSave = () => {
    if (capacity < 1) return;
    onSave({ ...room, capacity: Number(capacity), hasMattress });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Room {room.number}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Users size={16} /> Room size (max guests)
            </label>
            <input
              type="number"
              min={1}
              max={10}
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <BedDouble size={18} /> Extra mattress
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={hasMattress}
              onClick={() => setHasMattress(!hasMattress)}
              className={`relative w-12 h-7 rounded-full transition-colors ${hasMattress ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${hasMattress ? 'left-6' : 'left-1'}`}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomEditModal;
