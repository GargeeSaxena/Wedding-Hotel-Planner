import React from 'react';
import { useDraggable } from '@hello-pangea/dnd';
import { User, GripVertical } from 'lucide-react';

const GuestItem = ({ guest }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: guest.id,
        data: { guest },
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="flex items-center gap-3 p-3 bg-white border-2 border-slate-200 rounded-xl shadow-sm cursor-grab active:cursor-grabbing hover:bg-slate-50 mb-2 min-h-[48px] touch-manipulation"
        >
            <GripVertical size={16} className="text-gray-400" />
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <User size={16} className="text-blue-500" />
                {guest.name}
            </div>
        </div>
    );
};

export default GuestItem;
