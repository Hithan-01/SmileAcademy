import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useAnimationFrame } from "motion/react";
import { useMousePositionRef } from "../hooks/useMousePositionRef";

const FloatingContext = createContext(null);

const Floating = ({
  children,
  className = "",
  sensitivity = 1,
  easingFactor = 0.05,
  ...props
}) => {
  const containerRef = useRef(null);
  const elementsMap = useRef(new Map());
  const mousePositionRef = useMousePositionRef(containerRef);

  const registerElement = useCallback((id, element, depth) => {
    elementsMap.current.set(id, {
      element,
      depth,
      currentPosition: { x: 0, y: 0 },
    });
  }, []);

  const unregisterElement = useCallback((id) => {
    elementsMap.current.delete(id);
  }, []);

  useAnimationFrame(() => {
    if (!containerRef.current) return;

    elementsMap.current.forEach((data) => {
      const strength = data.depth * sensitivity * 3; // Movimiento sutil pero visible

      // Calculate new target position (invertido)
      const newTargetX = -mousePositionRef.current.x * strength;
      const newTargetY = -mousePositionRef.current.y * strength;

      // Check if we need to update
      const dx = newTargetX - data.currentPosition.x;
      const dy = newTargetY - data.currentPosition.y;

      // Update position only if we're still moving
      data.currentPosition.x += dx * easingFactor;
      data.currentPosition.y += dy * easingFactor;

      data.element.style.transform = `translate3d(${data.currentPosition.x}px, ${data.currentPosition.y}px, 0)`;
    });
  });

  return (
    <FloatingContext.Provider value={{ registerElement, unregisterElement }}>
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
        className={className}
        {...props}
      >
        {children}
      </div>
    </FloatingContext.Provider>
  );
};

export default Floating;

export const FloatingElement = ({
  children,
  className = "",
  depth = 1,
  style = {},
  ...props
}) => {
  const elementRef = useRef(null);
  const idRef = useRef(Math.random().toString(36).substring(7));
  const context = useContext(FloatingContext);

  useEffect(() => {
    if (!elementRef.current || !context) return;

    const nonNullDepth = depth ?? 0.01;

    context.registerElement(idRef.current, elementRef.current, nonNullDepth);
    return () => context.unregisterElement(idRef.current);
  }, [depth, context]);

  return (
    <div
      ref={elementRef}
      style={{
        position: 'absolute',
        willChange: 'transform',
        ...style
      }}
      className={className}
      {...props}
    >
      {children}
    </div>
  );
};
