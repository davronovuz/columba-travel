import { useRef, useEffect } from 'react';

export default function Globe3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const W = canvas.width = 500;
    const H = canvas.height = 500;
    const cx = W / 2, cy = H / 2;
    const R = 180;

    let angle = 0;
    let mouseX = 0, mouseY = 0;
    let targetTiltX = 0, targetTiltY = 0;
    let tiltX = 0, tiltY = 0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - W / 2) / W;
      mouseY = (e.clientY - rect.top - H / 2) / H;
      targetTiltX = mouseY * 0.4;
      targetTiltY = mouseX * 0.4;
    };
    window.addEventListener('mousemove', onMove);

    // Dots on sphere
    const dots: [number, number][] = [];
    for (let lat = -80; lat <= 80; lat += 18) {
      const latRad = (lat * Math.PI) / 180;
      const circumference = Math.cos(latRad);
      const count = Math.max(1, Math.round(circumference * 20));
      for (let i = 0; i < count; i++) {
        const lng = (i / count) * 360;
        dots.push([lat, lng]);
      }
    }

    // Flight arcs between random city pairs
    const cities: [number, number][] = [
      [41.3, 69.3],   // Tashkent
      [39.7, 66.9],   // Samarkand
      [39.7, 64.4],   // Bukhara
      [25.2, 55.3],   // Dubai
      [41.0, 28.9],   // Istanbul
      [4.17, 73.5],   // Maldives
      [48.8, 2.35],   // Paris
      [-8.3, 115.1],  // Bali
    ];

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      tiltX += (targetTiltX - tiltX) * 0.05;
      tiltY += (targetTiltY - tiltY) * 0.05;
      angle += 0.003;

      const project = (lat: number, lng: number): [number, number, number] => {
        const latR = (lat * Math.PI) / 180;
        const lngR = ((lng + angle * 57.3) * Math.PI) / 180;
        let x = Math.cos(latR) * Math.sin(lngR);
        let y = -Math.sin(latR);
        let z = Math.cos(latR) * Math.cos(lngR);
        // Tilt
        const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
        const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);
        const y2 = y * cosX - z * sinX;
        const z2 = y * sinX + z * cosX;
        const x3 = x * cosY + z2 * sinY;
        const z3 = -x * sinY + z2 * cosY;
        return [cx + x3 * R, cy + y2 * R, z3];
      };

      // Globe bg glow
      const grd = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R);
      grd.addColorStop(0, 'rgba(22,38,79,0.15)');
      grd.addColorStop(1, 'rgba(22,38,79,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();

      // Dots
      dots.forEach(([lat, lng]) => {
        const [px, py, pz] = project(lat, lng);
        if (pz < 0) return;
        const size = 0.8 + pz * 1.2;
        const alpha = 0.2 + pz * 0.5;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,162,39,${alpha})`;
        ctx.fill();
      });

      // City dots + flight arcs
      cities.forEach(([lat, lng], i) => {
        const [px, py, pz] = project(lat, lng);
        if (pz > 0) {
          // Pulse dot
          const alpha = 0.4 + pz * 0.6;
          ctx.beginPath();
          ctx.arc(px, py, 3 + pz * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(230,199,102,${alpha})`;
          ctx.fill();
          // Glow
          const grd2 = ctx.createRadialGradient(px, py, 0, px, py, 12);
          grd2.addColorStop(0, `rgba(201,162,39,${alpha * 0.4})`);
          grd2.addColorStop(1, 'rgba(201,162,39,0)');
          ctx.beginPath();
          ctx.arc(px, py, 12, 0, Math.PI * 2);
          ctx.fillStyle = grd2;
          ctx.fill();
        }
        // Arc to next city
        const next = cities[(i + 1) % cities.length];
        const [nx, ny, nz] = project(next[0], next[1]);
        if (pz > 0 && nz > 0) {
          const mx = (px + nx) / 2 - (ny - py) * 0.3;
          const my = (py + ny) / 2 + (nx - px) * 0.1 - 30;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(mx, my, nx, ny);
          ctx.strokeStyle = `rgba(201,162,39,${Math.min(pz, nz) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 6]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });

      // Equator ring
      ctx.beginPath();
      ctx.ellipse(cx, cy, R, R * Math.abs(Math.sin(tiltX + 0.1)), 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(201,162,39,0.08)';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 500, height: 500, maxWidth: '90vw', maxHeight: '90vw' }}
      className="opacity-80"
    />
  );
}
