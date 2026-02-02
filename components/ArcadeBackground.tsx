import React, { useEffect, useRef } from 'react';

interface ArcadeBackgroundProps {
  autoTimeMode?: boolean;
}

export default function ArcadeBackground({ autoTimeMode = false }: ArcadeBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configuração do Canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Cores do tema Arcade (inspirado em jogos clássicos dos anos 80)
    const COLORS = {
      background: '#0a0a1f',
      backgroundDeep: '#050510',
      neonPink: '#ff00ff',
      neonCyan: '#00ffff',
      neonYellow: '#ffff00',
      neonGreen: '#00ff00',
      neonRed: '#ff0000',
      neonOrange: '#ff8800',
      neonBlue: '#0080ff',
      neonPurple: '#8000ff',
      grid: '#1a1a4f',
      gridBright: '#2a2a6f',
    };

    // Stars piscando no fundo (estilo arcade espacial)
    class Star {
      x: number;
      y: number;
      size: number;
      brightness: number;
      speed: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.brightness = Math.random();
        this.speed = Math.random() * 0.02 + 0.01;
      }

      update() {
        this.brightness += this.speed;
        if (this.brightness > 1 || this.brightness < 0) {
          this.speed *= -1;
        }
      }

      draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.brightness})`;
        ctx.fillRect(Math.floor(this.x), Math.floor(this.y), this.size, this.size);
      }
    }

    // Partículas de pixel flutuantes com glow
    class PixelParticle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      shape: 'square' | 'circle' | 'star' | 'cross';
      rotation: number;
      rotationSpeed: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = 4 + Math.random() * 6;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        
        const colors = [
          COLORS.neonPink,
          COLORS.neonCyan,
          COLORS.neonYellow,
          COLORS.neonGreen,
          COLORS.neonOrange,
          COLORS.neonBlue,
          COLORS.neonPurple
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        const shapes: ('square' | 'circle' | 'star' | 'cross')[] = ['square', 'circle', 'star', 'cross'];
        this.shape = shapes[Math.floor(Math.random() * shapes.length)];
        this.rotation = 0;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }

      draw() {
        ctx.save();
        
        // Glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        switch(this.shape) {
          case 'square':
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            break;
          case 'circle':
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
            break;
          case 'star':
            this.drawStar(0, 0, this.size);
            break;
          case 'cross':
            ctx.fillRect(-this.size/2, -1, this.size, 2);
            ctx.fillRect(-1, -this.size/2, 2, this.size);
            break;
        }
        
        ctx.restore();
      }

      drawStar(x: number, y: number, size: number) {
        ctx.fillRect(x - size/2, y - 1, size, 2);
        ctx.fillRect(x - 1, y - size/2, 2, size);
        ctx.fillRect(x - size/3, y - size/3, size*0.66, 2);
        ctx.fillRect(x - size/3, y + size/3 - 2, size*0.66, 2);
      }
    }

    // Elementos de Space Invaders com animação suave
    class SpaceInvader {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      color: string;
      frame: number;
      type: number;
      oscillation: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = 32;
        this.speedY = 0.3 + Math.random() * 0.4;
        this.speedX = (Math.random() - 0.5) * 0.3;
        const colors = [COLORS.neonPink, COLORS.neonCyan, COLORS.neonGreen, COLORS.neonPurple];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.frame = 0;
        this.type = Math.floor(Math.random() * 3);
        this.oscillation = 0;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.oscillation) * 0.5;
        this.oscillation += 0.02;
        
        if (this.y > canvas.height + this.size) {
          this.y = -this.size;
          this.x = Math.random() * canvas.width;
        }
        if (this.x < -this.size) this.x = canvas.width;
        if (this.x > canvas.width + this.size) this.x = -this.size;
        
        this.frame = (this.frame + 0.08) % 2;
      }

      draw() {
        const s = this.size / 8;
        
        // Glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        
        // Diferentes designs de alien baseado no tipo
        let pattern: number[][] = [];
        
        if (this.type === 0) {
          // Alien clássico
          pattern = [
            [0,0,1,0,0,0,1,0],
            [0,0,0,1,0,1,0,0],
            [0,0,1,1,1,1,1,0],
            [0,1,0,1,1,0,1,0],
            [0,1,1,1,1,1,1,0],
            [0,0,1,0,0,1,0,0],
            [0,1,0,1,1,0,1,0],
            [1,0,1,0,0,1,0,1]
          ];
        } else if (this.type === 1) {
          // Alien médio
          pattern = [
            [0,0,0,1,1,0,0,0],
            [0,0,1,1,1,1,0,0],
            [0,1,1,1,1,1,1,0],
            [1,1,0,1,1,0,1,1],
            [1,1,1,1,1,1,1,1],
            [0,1,0,1,1,0,1,0],
            [1,0,0,0,0,0,0,1],
            [0,1,0,0,0,0,1,0]
          ];
        } else {
          // Alien chefe
          pattern = [
            [0,0,0,1,1,0,0,0],
            [0,0,1,1,1,1,0,0],
            [0,1,1,1,1,1,1,0],
            [1,1,1,0,0,1,1,1],
            [1,1,1,1,1,1,1,1],
            [1,0,1,1,1,1,0,1],
            [1,0,1,0,0,1,0,1],
            [0,0,0,1,1,0,0,0]
          ];
        }

        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 8; col++) {
            if (pattern[row][col] === 1) {
              ctx.fillRect(
                Math.floor(this.x + col * s), 
                Math.floor(this.y + row * s), 
                Math.ceil(s), 
                Math.ceil(s)
              );
            }
          }
        }
        
        ctx.shadowBlur = 0;
      }
    }

    // Pac-Man melhorado com trail
    class PacMan {
      x: number;
      y: number;
      size: number;
      speedX: number;
      mouthAngle: number;
      mouthSpeed: number;
      direction: 1 | -1;
      trail: {x: number, y: number, alpha: number}[];

      constructor() {
        this.x = -30;
        this.y = 100 + Math.random() * (canvas.height - 200);
        this.size = 24;
        this.speedX = 1.5 + Math.random() * 0.8;
        this.mouthAngle = 0;
        this.mouthSpeed = 0.2;
        this.direction = 1;
        this.trail = [];
      }

      update() {
        this.x += this.speedX;
        this.mouthAngle += this.mouthSpeed;
        
        if (this.mouthAngle > 0.8 || this.mouthAngle < 0) {
          this.mouthSpeed *= -1;
        }

        // Adicionar trail
        if (Math.random() > 0.7) {
          this.trail.push({ x: this.x, y: this.y, alpha: 1 });
        }

        // Atualizar trail
        this.trail = this.trail.filter(t => {
          t.alpha -= 0.05;
          return t.alpha > 0;
        });

        if (this.x > canvas.width + 30) {
          this.x = -30;
          this.y = 100 + Math.random() * (canvas.height - 200);
          this.trail = [];
        }
      }

      draw() {
        // Desenhar trail
        this.trail.forEach(t => {
          ctx.globalAlpha = t.alpha * 0.5;
          ctx.fillStyle = COLORS.neonYellow;
          ctx.beginPath();
          ctx.arc(t.x, t.y, this.size / 3, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Glow effect
        ctx.shadowBlur = 25;
        ctx.shadowColor = COLORS.neonYellow;
        
        // Corpo do Pac-Man
        ctx.fillStyle = COLORS.neonYellow;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, this.mouthAngle, Math.PI * 2 - this.mouthAngle);
        ctx.lineTo(this.x, this.y);
        ctx.fill();

        // Olho
        ctx.shadowBlur = 0;
        ctx.fillStyle = COLORS.background;
        ctx.beginPath();
        ctx.arc(this.x + 6, this.y - 8, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Fantasma do Pac-Man
    class Ghost {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      waveOffset: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = 20;
        this.speedX = (Math.random() - 0.5) * 1.2;
        this.speedY = (Math.random() - 0.5) * 1.2;
        const colors = [COLORS.neonRed, COLORS.neonPink, COLORS.neonCyan, COLORS.neonOrange];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.waveOffset = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.waveOffset += 0.1;

        if (this.x < -this.size) this.x = canvas.width + this.size;
        if (this.x > canvas.width + this.size) this.x = -this.size;
        if (this.y < -this.size) this.y = canvas.height + this.size;
        if (this.y > canvas.height + this.size) this.y = -this.size;
      }

      draw() {
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;

        // Cabeça redonda
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, Math.PI, 0);
        ctx.lineTo(this.x + this.size, this.y);
        
        // Ondas na parte de baixo
        for (let i = 0; i < 4; i++) {
          const waveX = this.x - this.size + (i * this.size / 2);
          const waveY = this.y + Math.sin(this.waveOffset + i) * 3;
          if (i === 0) {
            ctx.lineTo(waveX, waveY);
          } else {
            ctx.lineTo(waveX, waveY);
          }
        }
        ctx.lineTo(this.x + this.size, this.y);
        ctx.closePath();
        ctx.fill();

        // Olhos
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(this.x - 8, this.y - 5, 6, 8);
        ctx.fillRect(this.x + 2, this.y - 5, 6, 8);
        
        ctx.fillStyle = COLORS.neonBlue;
        ctx.fillRect(this.x - 6, this.y - 3, 3, 4);
        ctx.fillRect(this.x + 4, this.y - 3, 3, 4);
      }
    }

    // Grid 3D com perspectiva
    const drawGrid = (time: number) => {
      const gridSize = 50;
      const perspective = 0.7;
      
      // Grid horizontal com efeito de profundidade
      for (let y = 0; y < canvas.height; y += gridSize) {
        const alpha = Math.max(0.1, 0.4 - (y / canvas.height) * 0.3);
        const lineWidth = y < canvas.height / 2 ? 1 : 2;
        
        ctx.strokeStyle = `rgba(138, 43, 226, ${alpha})`;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Grid vertical
      for (let x = 0; x < canvas.width; x += gridSize) {
        const alpha = 0.3;
        ctx.strokeStyle = `rgba(138, 43, 226, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Linhas de energia pulsantes
      ctx.strokeStyle = COLORS.neonCyan;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 10;
      ctx.shadowColor = COLORS.neonCyan;
      
      const pulse = Math.sin(time / 500) * 0.5 + 0.5;
      ctx.globalAlpha = pulse * 0.5;
      
      for (let i = 0; i < 3; i++) {
        const y = (canvas.height / 4) * (i + 1);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
      
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    // Criar estrelas
    const stars: Star[] = [];
    for (let i = 0; i < 100; i++) {
      stars.push(new Star());
    }

    // Criar partículas
    const particles: PixelParticle[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push(new PixelParticle());
    }

    // Criar Space Invaders
    const invaders: SpaceInvader[] = [];
    for (let i = 0; i < 8; i++) {
      invaders.push(new SpaceInvader());
    }

    // Criar Pac-Mans
    const pacmans: PacMan[] = [];
    for (let i = 0; i < 3; i++) {
      const pac = new PacMan();
      pac.y = 150 + i * 250;
      pacmans.push(pac);
    }

    // Criar Fantasmas
    const ghosts: Ghost[] = [];
    for (let i = 0; i < 4; i++) {
      ghosts.push(new Ghost());
    }

    let startTime = Date.now();

    // Animação
    const animate = () => {
      const currentTime = Date.now() - startTime;

      // Fundo gradiente neon com animação
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      const hue = (currentTime / 50) % 360;
      gradient.addColorStop(0, COLORS.backgroundDeep);
      gradient.addColorStop(0.3, '#0f0f2f');
      gradient.addColorStop(0.6, '#1a0a3f');
      gradient.addColorStop(1, '#2a0a4f');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid animado
      drawGrid(currentTime);

      // Desenhar estrelas
      stars.forEach(star => {
        star.update();
        star.draw();
      });

      // Desenhar partículas
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Desenhar fantasmas
      ghosts.forEach(ghost => {
        ghost.update();
        ghost.draw();
      });

      // Desenhar Space Invaders
      invaders.forEach(invader => {
        invader.update();
        invader.draw();
      });

      // Desenhar Pac-Man
      pacmans.forEach(pac => {
        pac.update();
        pac.draw();
      });

      // Efeito de scanlines CRT mais pronunciado
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      for (let y = 0; y < canvas.height; y += 3) {
        ctx.fillRect(0, y, canvas.width, 1);
      }

      // Vinheta nas bordas
      const vignetteGradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 1.5
      );
      vignetteGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignetteGradient.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
      ctx.fillStyle = vignetteGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [autoTimeMode]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
