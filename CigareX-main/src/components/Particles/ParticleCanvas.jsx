import React, { useRef, useEffect } from "react";
import { HISTORICAL_WASTE_MODEL } from '../../data/constants';

class SmokeParticle {
    constructor(canvas) {
        this.reset(canvas);
        this.y = Math.random() * canvas.height;
    }
    reset(canvas) {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;
        this.size = Math.random() * 60 + 20;
        this.speed = Math.random() * 0.5 + 0.2;
        this.alpha = Math.random() * 0.06 + 0.03;
        this.drift = (Math.random() - 0.5) * 0.5;
    }
    update(canvas) {
        this.y -= this.speed;
        this.x += this.drift;
        if (this.y < -100) this.reset(canvas);
    }
    draw(ctx) {
        ctx.beginPath();
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        grad.addColorStop(0, `rgba(100, 100, 100, ${this.alpha})`);
        grad.addColorStop(1, `rgba(100, 100, 100, 0)`);
        ctx.fillStyle = grad;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class CigaretteParticle {
    constructor(canvas) {
        this.reset(canvas);
        this.y = Math.random() * canvas.height;
    }
    reset(canvas) {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.speed = Math.random() * 4 + 2;
        this.rotation = Math.random() * 360;
        this.rotSpeed = (Math.random() - 0.5) * 5;
        this.width = 12;
        this.height = 3;
    }
    update(canvas, mouse) {
        this.y += this.speed;
        this.rotation += this.rotSpeed;

        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repelRadius = 200;

        if (dist < repelRadius && dist > 0) {
            const force = (repelRadius - dist) / repelRadius;
            this.x += (dx / dist) * force * 10;
            this.y += (dy / dist) * force * 10;
            this.rotation += force * 20;
        }

        if (this.y > canvas.height + 50) this.reset(canvas);
        if (this.x < -100) this.x = canvas.width + 100;
        if (this.x > canvas.width + 100) this.x = -100;
    }
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = "#D97706";
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width * 0.3, this.height);
        ctx.fillStyle = "#F3F4F6";
        ctx.fillRect(-this.width / 2 + (this.width * 0.3), -this.height / 2, this.width * 0.7, this.height);
        ctx.restore();
    }
}

const ParticleCanvas = ({ sliderValue, cityMode }) => {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });
    const particlesRef = useRef({ smoke: [], rain: [] });

    const baseLoad = HISTORICAL_WASTE_MODEL[cityMode];

    // Store target counts in refs to avoid re-running useEffect
    const targetRainCount = useRef(0);
    const targetSmokeDensity = useRef(0);

    useEffect(() => {
        const base = Math.sqrt(baseLoad) * 0.15;
        const userAdd = sliderValue * 10;
        targetRainCount.current = Math.min(Math.floor(base + userAdd), 800);

        targetSmokeDensity.current = Math.max(6, Math.floor(sliderValue * 1.2) + (cityMode === 'hyderabad' ? 14 : 8));
    }, [baseLoad, sliderValue, cityMode]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", resize);

        const handleMouseMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener("mousemove", handleMouseMove);
        resize();

        const particles = particlesRef.current;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Adjust particle arrays smoothly without recreating them
            const { smoke, rain } = particles;

            while (smoke.length < targetSmokeDensity.current) smoke.push(new SmokeParticle(canvas));
            while (smoke.length > targetSmokeDensity.current) smoke.pop();

            while (rain.length < targetRainCount.current) rain.push(new CigaretteParticle(canvas));
            while (rain.length > targetRainCount.current) rain.pop();

            smoke.forEach(p => { p.update(canvas); p.draw(ctx); });
            rain.forEach(p => { p.update(canvas, mouseRef.current); p.draw(ctx); });

            animationRef.current = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationRef.current);
            // Optionally clear arrays when component unmounts
            particles.smoke = [];
            particles.rain = [];
        };
    }, []); // Empty dependency array ensures we only bind listeners once

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10 opacity-45" />;
};

export default ParticleCanvas;
