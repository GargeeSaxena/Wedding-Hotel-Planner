import React from 'react';
import { useDroppable } from '@hello-pangea/dnd';
import { Users, BedDouble, Settings2 } from 'lucide-react';
import { getRoomStatus } from '../utils/dataManager';
import clsx from 'clsx';

const RoomCard = ({ room, guests, onRemoveGuest, onEditRoom }) => {
  const { setNodeRef } = useDroppable({ id: room.id });
  const status = getRoomStatus({ ...room, guests });

  const statusColors = {
    green: 'bg-green-100 border-green-400',
    orange: 'bg-orange-100 border-orange-400',
    red: 'bg-red-100 border-red-400',
  };
  const headerColors = {
    green: 'bg-green-200 text-green-800',
    orange: 'bg-orange-200 text-orange-800',
    red: 'bg-red-200 text-red-800',
  };

  return (
    <div
      ref={setNodeRef}
      className={clsx(
        'border-2 rounded-xl shadow-sm flex flex-col transition-colors min-h-[180px] touch-manipulation',
        statusColors[status]
      )}
    >
      <div className={clsx('p-3 font-bold flex justify-between items-center rounded-t-xl', headerColors[status])}>
        <span>Room {room.number}</span>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-sm">
            <Users size={16} />
            {guests.length}/{room.capacity}
          </span>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onEditRoom?.(room); }}
            className="p-1.5 rounded-lg hover:bg-white/30"
            aria-label="Edit room"
          >
            <Settings2 size={18} />
          </button>
        </div>
      </div>

      <div className="p-3 flex-1 flex flex-col gap-2 min-h-[80px]">
        {guests.length === 0 && (
          <div className="text-gray-500 text-sm text-center py-4">Drop guests here</div>
        )}
        {guests.map((guest) => (
          <div
            key={guest.id}
            className="bg-white/90 p-2 rounded-lg border text-sm shadow-sm flex justify-between items-center"
          >
            <span className="font-medium text-gray-800 truncate">{guest.name}</span>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onRemoveGuest(guest.id, room.id); }}
              className="shrink-0 p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50"
              aria-label={`Remove ${guest.name}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="p-2 border-t border-black/10 bg-white/50 rounded-b-xl text-xs flex justify-between items-center text-gray-600">
        {room.hasMattress ? (
          <span className="flex items-center gap-1 px-2 py-1 bg-blue-200 rounded-full">
            <BedDouble size={12} /> Mattress+
          </span>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
};

export default RoomCard;
