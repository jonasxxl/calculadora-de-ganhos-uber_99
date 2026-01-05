import { useRef, useState, MouseEvent } from 'react';

export const useDraggableScroll = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [hasMoved, setHasMoved] = useState(false); // Track if actually moved

    const onMouseDown = (e: MouseEvent) => {
        if (!ref.current) return;
        setIsDragging(true);
        setHasMoved(false); // Reset movement flag
        setStartX(e.pageX - ref.current.offsetLeft);
        setScrollLeft(ref.current.scrollLeft);
    };

    const onMouseLeave = () => {
        setIsDragging(false);
    };

    const onMouseUp = () => {
        setIsDragging(false);
    };

    const onMouseMove = (e: MouseEvent) => {
        if (!isDragging || !ref.current) return;
        e.preventDefault();
        const x = e.pageX - ref.current.offsetLeft;
        const walk = (x - startX) * 1.5;

        // Only consider it a "move" if dragged more than 5px to prevent blocking clicks
        if (Math.abs(walk) > 5) {
            setHasMoved(true);
        }

        ref.current.scrollLeft = scrollLeft - walk;
    };

    return { ref, events: { onMouseDown, onMouseLeave, onMouseUp, onMouseMove }, hasMoved };
};
