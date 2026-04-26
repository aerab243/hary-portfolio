'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from '@phosphor-icons/react';
import { TAGLINES } from '@/lib/constants';
import styles from './Hero.module.css';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentTagline, setCurrentTagline] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % TAGLINES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Particle[] = [];
    let mouseX = 0;
    let mouseY = 0;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.5 ? '#E8505B' : '#2D5A4A';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          this.x -= dx * 0.02;
          this.y -= dy * 0.02;
          this.opacity = Math.min(0.8, this.opacity + 0.02);
        } else {
          this.opacity = Math.max(0.2, this.opacity - 0.005);
        }

        if (this.x < 0 || this.x > canvas!.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.speedY *= -1;
      }

      draw() {
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fillStyle = this.color;
        ctx!.globalAlpha = this.opacity;
        ctx!.fill();
        ctx!.globalAlpha = 1;
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      particles.length = 0;
      for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className={styles.hero}>
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={styles.content}>
        <div className={styles.greeting} style={{ animationDelay: '0ms' }}>
          <span className={styles.greetingLine} />
          <span>Bienvenue</span>
        </div>

        <h1 className={styles.title} style={{ animationDelay: '200ms' }}>
          <span className={styles.titleLine}>Hary</span>
        </h1>

        <div className={styles.tagline} style={{ animationDelay: '400ms' }}>
          <span className={styles.taglineText}>{TAGLINES[currentTagline]}</span>
        </div>

        <p className={styles.subtitle} style={{ animationDelay: '600ms' }}>
          Je transforme des communautés en ambassadeurs<br />
          et crée des visuels qui arrêtent le scroll.
        </p>

        <div className={styles.actions} style={{ animationDelay: '800ms' }}>
          <Link href="/work" className={styles.primaryCta}>
            Voir mes projets
            <ArrowRight size={20} weight="bold" />
          </Link>
          <Link href="/contact" className={styles.secondaryCta}>
            Discutons ensemble
          </Link>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span>Découvrir</span>
        <ArrowDown size={20} />
      </div>

      <div className={styles.decorative}>
        <div className={styles.circle} />
        <div className={styles.square} />
      </div>

      <style jsx global>{`
        .hero-enter {
          opacity: 0;
          transform: translateY(30px);
        }
      `}</style>
    </section>
  );
}
