import { useRef, useCallback, useEffect } from 'react';

/**
 * useParallaxTilt — A reusable hook that applies a 3D parallax tilt
 * effect to a DOM element based on mouse position.
 *
 * @param {object} options
 * @param {number} options.maxTilt - Maximum tilt in degrees (default: 8)
 * @param {number} options.scale - Scale on hover (default: 1.02)
 * @param {boolean} options.glare - Whether to add a glare effect (default: false)
 * @param {string} options.perspective - CSS perspective value (default: '1000px')
 * @returns {React.RefObject} ref to attach to the target element
 */
export const useParallaxTilt = ({
    maxTilt = 8,
    scale = 1.02,
    glare = false,
    perspective = '1000px',
} = {}) => {
    const ref = useRef(null);
    const glareRef = useRef(null);
    const rafId = useRef(null);

    const handleMouseMove = useCallback((e) => {
        const el = ref.current;
        if (!el) return;

        // Cancel any pending frame to avoid stacking
        if (rafId.current) cancelAnimationFrame(rafId.current);

        rafId.current = requestAnimationFrame(() => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -maxTilt;
            const rotateY = ((x - centerX) / centerX) * maxTilt;

            el.style.transform = `perspective(${perspective}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;

            if (glare && glareRef.current) {
                const angle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI) + 90;
                const intensity = Math.min(
                    Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2) / Math.max(centerX, centerY),
                    1
                );
                glareRef.current.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,${intensity * 0.25}) 0%, transparent 80%)`;
                glareRef.current.style.opacity = '1';
            }
        });
    }, [maxTilt, scale, glare, perspective]);

    const handleMouseLeave = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        if (rafId.current) cancelAnimationFrame(rafId.current);
        el.style.transform = `perspective(${perspective}) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        el.style.transition = 'transform 0.5s ease-out';
        if (glare && glareRef.current) {
            glareRef.current.style.opacity = '0';
        }
        // Remove transition after reset so it doesn't interfere with mousemove
        setTimeout(() => {
            if (el) el.style.transition = 'transform 0.1s ease-out';
        }, 500);
    }, [perspective, glare]);

    const handleMouseEnter = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        el.style.transition = 'transform 0.1s ease-out';
    }, []);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Set initial styles
        el.style.willChange = 'transform';
        el.style.transition = 'transform 0.5s ease-out';

        // If glare is enabled, create the glare overlay element
        if (glare) {
            const glareEl = document.createElement('div');
            glareEl.style.cssText = `
                position: absolute;
                inset: 0;
                pointer-events: none;
                border-radius: inherit;
                opacity: 0;
                transition: opacity 0.3s ease;
                z-index: 10;
            `;
            el.style.position = 'relative';
            el.style.overflow = 'hidden';
            el.appendChild(glareEl);
            glareRef.current = glareEl;
        }

        el.addEventListener('mousemove', handleMouseMove);
        el.addEventListener('mouseleave', handleMouseLeave);
        el.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            el.removeEventListener('mousemove', handleMouseMove);
            el.removeEventListener('mouseleave', handleMouseLeave);
            el.removeEventListener('mouseenter', handleMouseEnter);
            if (rafId.current) cancelAnimationFrame(rafId.current);
            if (glare && glareRef.current && el.contains(glareRef.current)) {
                el.removeChild(glareRef.current);
            }
        };
    }, [handleMouseMove, handleMouseLeave, handleMouseEnter, glare]);

    return ref;
};
