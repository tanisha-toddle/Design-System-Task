import React, { useCallback, useEffect, useRef } from "react";

export interface ClickAwayEventListenerProps extends React.ComponentPropsWithoutRef<"div"> {
    onClickAway: () => void;
    children: React.ReactNode;
};

const ClickAwayEventListener: React.FC<ClickAwayEventListenerProps> = ({
    onClickAway,
    children,
    ...divProps
}) => {

    const containerRef = useRef<HTMLDivElement | null>(null);

    const handleClickOutside = useCallback((event: MouseEvent) => {
        
        const target = event.target as Node;

        if (containerRef.current && !containerRef.current.contains(target)) {
            onClickAway();
        }

    },[onClickAway]);

    useEffect(() => {
        
        document.addEventListener("click", handleClickOutside);

        return () => document.removeEventListener("click", handleClickOutside);

    }, [handleClickOutside]);

    return <div ref={containerRef} {...divProps}>{children}</div>;
};

export default ClickAwayEventListener;
