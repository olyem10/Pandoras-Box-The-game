import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ALL_ROOMS,
  DEPARTMENTS,
  HOSPITAL_GRID_COLS,
  HOSPITAL_GRID_ROWS,
  TILE_SIZE,
  getDepartmentById,
} from '../data/departments';
import { ActivePatient, DepartmentId, HospitalRoom, LanguageCode, RoomEquipment } from '../types/clinical';
import { t } from '../utils/i18n';
import { ZoomIn, ZoomOut, Maximize2, Pause, Play, FastForward } from 'lucide-react';

interface HospitalCanvasProps {
  patients: ActivePatient[];
  selectedPatientId: string | null;
  selectedRoomId: string | null;
  onSelectPatient: (instanceId: string) => void;
  onSelectRoom: (roomId: string | null) => void;
  focusedDepartment: DepartmentId | 'ALL';
  onFocusDepartment: (dept: DepartmentId | 'ALL') => void;
  simSpeed: 0 | 1 | 2;
  onChangeSimSpeed: (speed: 0 | 1 | 2) => void;
  installedUpgrades: string[];
  lang: LanguageCode;
}

function drawEquipment(ctx: CanvasRenderingContext2D, eq: RoomEquipment, room: HospitalRoom, accent: string) {
  const cx = (room.x + eq.rx * room.w) * TILE_SIZE;
  const cy = (room.y + eq.ry * room.h) * TILE_SIZE;

  ctx.save();
  ctx.translate(cx, cy);

  switch (eq.type) {
    case 'bed':
    case 'trauma_bed':
    case 'icu_bed': {
      const bw = 24;
      const bh = 36;
      // Shadow
      ctx.fillStyle = 'rgba(15, 37, 55, 0.08)';
      ctx.fillRect(-bw / 2 + 2, -bh / 2 + 2, bw, bh);
      // Frame
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = eq.type === 'icu_bed' ? '#0E7490' : eq.type === 'trauma_bed' ? '#C81E1E' : '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
      ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
      // Pillow
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(-bw / 2 + 3, -bh / 2 + 3, bw - 6, 7);
      // Blanket
      ctx.fillStyle = eq.type === 'icu_bed' ? '#CFFAFE' : eq.type === 'trauma_bed' ? '#FEE2E2' : '#E0F2FE';
      ctx.fillRect(-bw / 2 + 2, -bh / 2 + 13, bw - 4, bh - 15);
      // Bedside monitor
      if (eq.type === 'icu_bed' || eq.type === 'trauma_bed') {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(bw / 2 + 2, -bh / 2 + 2, 8, 10);
        ctx.fillStyle = '#10B981';
        ctx.fillRect(bw / 2 + 3.5, -bh / 2 + 4, 5, 1.5);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(bw / 2 + 3.5, -bh / 2 + 7, 5, 1.5);
      }
      break;
    }

    case 'or_table': {
      // Sterile floor circle
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(4, 120, 87, 0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(4, 120, 87, 0.25)';
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
      // Surgical table
      ctx.fillStyle = '#0F2537';
      ctx.fillRect(-13, -24, 26, 48);
      ctx.fillStyle = '#10B981';
      ctx.fillRect(-10, -14, 20, 28);
      // Overhead surgical light boom
      ctx.beginPath();
      ctx.arc(0, -4, 11, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fill();
      ctx.strokeStyle = '#047857';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Anesthesia machine
      ctx.fillStyle = '#334155';
      ctx.fillRect(-32, -22, 12, 18);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-30, -19, 8, 6);
      break;
    }

    case 'ct_scanner':
    case 'mri_scanner': {
      const isMri = eq.type === 'mri_scanner';
      // Patient sliding table
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-10, -4, 20, 36);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-8, -2, 16, 32);
      // Gantry ring
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = isMri ? '#4338CA' : '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-28, -26, 56, 26, 8);
      ctx.fill();
      ctx.stroke();
      // Bore aperture
      ctx.beginPath();
      ctx.arc(0, -13, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      ctx.strokeStyle = isMri ? '#818CF8' : '#38BDF8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      break;
    }

    case 'cath_arm': {
      // Angiography table
      ctx.fillStyle = '#334155';
      ctx.fillRect(-11, -24, 22, 48);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(-8, -20, 16, 40);
      // C-Arm fluoroscopy arc
      ctx.strokeStyle = '#BE123C';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -4, 20, -Math.PI * 0.25, Math.PI * 0.75);
      ctx.stroke();
      // Monitor bank
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(18, -20, 14, 24);
      ctx.fillStyle = '#FB7185';
      ctx.fillRect(20, -16, 10, 5);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(20, -8, 10, 5);
      break;
    }

    case 'xray_unit':
    case 'ultrasound': {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.3;
      ctx.fillRect(-14, -18, 28, 36);
      ctx.strokeRect(-14, -18, 28, 36);
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-6, -6, 12, 12);
      ctx.fillStyle = eq.type === 'ultrasound' ? '#0EA5E9' : '#94A3B8';
      ctx.fillRect(-4, -4, 8, 8);
      break;
    }

    case 'lab_analyzer': {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#7E22CE';
      ctx.lineWidth = 1.4;
      ctx.fillRect(-18, -12, 36, 24);
      ctx.strokeRect(-18, -12, 36, 24);
      // Sample racks
      ctx.fillStyle = '#F3E8FF';
      ctx.fillRect(-14, -8, 14, 16);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(4, -8, 10, 10);
      ctx.fillStyle = '#A855F7';
      ctx.fillRect(6, -6, 6, 4);
      break;
    }

    case 'desk': {
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-18, -9, 36, 18);
      ctx.strokeRect(-18, -9, 36, 18);
      // Monitor
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-7, -5, 14, 7);
      ctx.fillStyle = accent;
      ctx.fillRect(-5, -3, 10, 3);
      break;
    }

    case 'waiting_chairs': {
      for (let i = -1; i <= 1; i++) {
        ctx.fillStyle = '#CBD5E1';
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1;
        ctx.fillRect(i * 13 - 5, -6, 10, 12);
        ctx.strokeRect(i * 13 - 5, -6, 10, 12);
      }
      break;
    }

    case 'spirometer':
    case 'eeg_unit':
    case 'cast_table': {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.4;
      ctx.fillRect(-15, -14, 30, 28);
      ctx.strokeRect(-15, -14, 30, 28);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.2;
      ctx.fillRect(-11, -10, 22, 20);
      ctx.globalAlpha = 1;
      break;
    }
  }

  ctx.restore();
}

export const HospitalCanvas: React.FC<HospitalCanvasProps> = ({
  patients,
  selectedPatientId,
  selectedRoomId,
  onSelectPatient,
  onSelectRoom,
  focusedDepartment,
  onFocusDepartment,
  simSpeed,
  onChangeSimSpeed,
  installedUpgrades,
  lang,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [zoom, setZoom] = useState(0.88);
  const [pan, setPan] = useState({ x: 24, y: 18 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const touchStateRef = useRef<{
    mode: 'none' | 'pan' | 'pinch';
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: number;
    initialDist: number;
    initialZoom: number;
    pinchWorldX: number;
    pinchWorldY: number;
  }>({
    mode: 'none',
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
    moved: 0,
    initialDist: 0,
    initialZoom: 1,
    pinchWorldX: 0,
    pinchWorldY: 0,
  });
  const [hoveredPatientId, setHoveredPatientId] = useState<string | null>(null);
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);
  const animTickRef = useRef(0);

  const mapWidth = HOSPITAL_GRID_COLS * TILE_SIZE;
  const mapHeight = HOSPITAL_GRID_ROWS * TILE_SIZE;

  // Auto-fit on mount or when focusing a specific department
  const fitViewToDepartment = useCallback(
    (deptId: DepartmentId | 'ALL') => {
      const container = containerRef.current;
      if (!container) return;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (cw === 0 || ch === 0) return;

      if (deptId === 'ALL') {
        const pad = cw < 640 ? 12 : 32;
        const fitZoom = Math.min((cw - pad) / mapWidth, (ch - pad) / mapHeight, 1.05);
        const clampedZoom = Math.max(0.20, fitZoom);
        setZoom(clampedZoom);
        setPan({
          x: (cw - mapWidth * clampedZoom) / 2,
          y: (ch - mapHeight * clampedZoom) / 2,
        });
        return;
      }

      const dept = getDepartmentById(deptId);
      const minX = Math.min(...dept.rooms.map((r) => r.x)) * TILE_SIZE;
      const minY = Math.min(...dept.rooms.map((r) => r.y)) * TILE_SIZE;
      const maxX = Math.max(...dept.rooms.map((r) => r.x + r.w)) * TILE_SIZE;
      const maxY = Math.max(...dept.rooms.map((r) => r.y + r.h)) * TILE_SIZE;
      const dw = maxX - minX + (cw < 640 ? 48 : 90);
      const dh = maxY - minY + (cw < 640 ? 48 : 90);
      const minDeptZoom = cw < 640 ? 0.42 : 0.9;
      const targetZoom = Math.min(Math.max(Math.min(cw / dw, ch / dh), minDeptZoom), 1.65);
      const centerX = (minX + maxX) / 2;
      const centerY = (minY + maxY) / 2;
      setZoom(targetZoom);
      setPan({
        x: cw / 2 - centerX * targetZoom,
        y: ch / 2 - centerY * targetZoom,
      });
    },
    [mapWidth, mapHeight]
  );

  useEffect(() => {
    fitViewToDepartment(focusedDepartment);
  }, [focusedDepartment, fitViewToDepartment]);

  useEffect(() => {
    const handleResize = () => fitViewToDepartment(focusedDepartment);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [focusedDepartment, fitViewToDepartment]);

  // Screen to world coordinates
  const screenToWorld = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { wx: 0, wy: 0 };
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    return {
      wx: (sx - pan.x) / zoom,
      wy: (sy - pan.y) / zoom,
    };
  };

  // Hit-testing patients first, then rooms
  const findHit = (wx: number, wy: number, isTouch = false) => {
    const patientRadius = isTouch ? Math.max(26, 22 / Math.max(0.25, zoom)) : 18;
    for (const p of patients) {
      if (p.status === 'DISCHARGED' || p.status === 'DECEASED') continue;
      const px = p.x * TILE_SIZE;
      const py = p.y * TILE_SIZE;
      const dist = Math.hypot(wx - px, wy - py);
      if (dist <= patientRadius) {
        return { type: 'patient' as const, id: p.instanceId };
      }
    }
    for (const r of ALL_ROOMS) {
      const rx = r.x * TILE_SIZE;
      const ry = r.y * TILE_SIZE;
      const rw = r.w * TILE_SIZE;
      const rh = r.h * TILE_SIZE;
      if (wx >= rx && wx <= rx + rw && wy >= ry && wy <= ry + rh) {
        return { type: 'room' as const, id: r.id };
      }
    }
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setPan({ x: dragStartRef.current.panX + dx, y: dragStartRef.current.panY + dy });
      return;
    }
    const { wx, wy } = screenToWorld(e.clientX, e.clientY);
    const hit = findHit(wx, wy, false);
    if (hit?.type === 'patient') {
      setHoveredPatientId(hit.id);
      setHoveredRoomId(null);
    } else if (hit?.type === 'room') {
      setHoveredPatientId(null);
      setHoveredRoomId(hit.id);
    } else {
      setHoveredPatientId(null);
      setHoveredRoomId(null);
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    const moved = Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y);
    setIsDragging(false);
    if (moved < 6) {
      const { wx, wy } = screenToWorld(e.clientX, e.clientY);
      const hit = findHit(wx, wy, false);
      if (hit?.type === 'patient') {
        onSelectPatient(hit.id);
      } else if (hit?.type === 'room') {
        onSelectRoom(hit.id);
      } else {
        onSelectRoom(null);
      }
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom((prev) => Math.min(1.85, Math.max(0.22, +(prev + delta).toFixed(2))));
  };

  // Mobile Touch Gestures: 1-finger pan/tap & 2-finger pinch-to-zoom
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      touchStateRef.current = {
        mode: 'pan',
        startX: touch.clientX,
        startY: touch.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
        moved: 0,
        initialDist: 0,
        initialZoom: zoom,
        pinchWorldX: 0,
        pinchWorldY: 0,
      };
      setIsDragging(true);
    } else if (e.touches.length === 2) {
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      const midX = (t0.clientX + t1.clientX) / 2;
      const midY = (t0.clientY + t1.clientY) / 2;
      const { wx, wy } = screenToWorld(midX, midY);
      touchStateRef.current = {
        mode: 'pinch',
        startX: midX,
        startY: midY,
        startPanX: pan.x,
        startPanY: pan.y,
        moved: 99,
        initialDist: Math.max(1, dist),
        initialZoom: zoom,
        pinchWorldX: wx,
        pinchWorldY: wy,
      };
      setIsDragging(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const ts = touchStateRef.current;
    if (ts.mode === 'pan' && e.touches.length === 1) {
      const touch = e.touches[0];
      const dx = touch.clientX - ts.startX;
      const dy = touch.clientY - ts.startY;
      ts.moved = Math.max(ts.moved, Math.hypot(dx, dy));
      setPan({ x: ts.startPanX + dx, y: ts.startPanY + dy });
    } else if (e.touches.length === 2) {
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      const midX = (t0.clientX + t1.clientX) / 2;
      const midY = (t0.clientY + t1.clientY) / 2;

      if (ts.mode !== 'pinch') {
        const { wx, wy } = screenToWorld(midX, midY);
        ts.mode = 'pinch';
        ts.initialDist = Math.max(1, dist);
        ts.initialZoom = zoom;
        ts.pinchWorldX = wx;
        ts.pinchWorldY = wy;
        ts.moved = 99;
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const sx = midX - rect.left;
      const sy = midY - rect.top;

      const scaleFactor = dist / ts.initialDist;
      const nextZoom = Math.min(1.85, Math.max(0.22, +(ts.initialZoom * scaleFactor).toFixed(3)));
      setZoom(nextZoom);
      setPan({
        x: sx - ts.pinchWorldX * nextZoom,
        y: sy - ts.pinchWorldY * nextZoom,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const ts = touchStateRef.current;
    if (e.touches.length === 0) {
      setIsDragging(false);
      if (ts.mode === 'pan' && ts.moved < 12 && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        const { wx, wy } = screenToWorld(touch.clientX, touch.clientY);
        const hit = findHit(wx, wy, true);
        if (hit?.type === 'patient') {
          onSelectPatient(hit.id);
        } else if (hit?.type === 'room') {
          onSelectRoom(hit.id);
        } else {
          onSelectRoom(null);
        }
      }
      touchStateRef.current.mode = 'none';
    } else if (e.touches.length === 1 && ts.mode === 'pinch') {
      const touch = e.touches[0];
      touchStateRef.current = {
        ...ts,
        mode: 'pan',
        startX: touch.clientX,
        startY: touch.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
        moved: 99,
      };
    }
  };

  // Main Canvas Render Loop
  useEffect(() => {
    let rafId = 0;

    const render = () => {
      animTickRef.current += 0.03;
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const dpr = window.devicePixelRatio || 1;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Pediatric-friendly soft sky-aqua architectural backdrop
      ctx.fillStyle = '#DCEFF0';
      ctx.fillRect(0, 0, cw, ch);

      ctx.translate(pan.x, pan.y);
      ctx.scale(zoom, zoom);

      // Hospital building footprint slab with subtle architectural drop shadow
      ctx.fillStyle = 'rgba(15, 37, 55, 0.08)';
      ctx.fillRect(10, 10, mapWidth, mapHeight);
      ctx.fillStyle = '#FCFEFE';
      ctx.fillRect(0, 0, mapWidth, mapHeight);

      // Subtle architectural floor tiles in corridors
      ctx.strokeStyle = '#D7EAE9';
      ctx.lineWidth = 0.6;
      for (let gx = 0; gx <= HOSPITAL_GRID_COLS; gx++) {
        ctx.beginPath();
        ctx.moveTo(gx * TILE_SIZE, 0);
        ctx.lineTo(gx * TILE_SIZE, mapHeight);
        ctx.stroke();
      }
      for (let gy = 0; gy <= HOSPITAL_GRID_ROWS; gy++) {
        ctx.beginPath();
        ctx.moveTo(0, gy * TILE_SIZE);
        ctx.lineTo(mapWidth, gy * TILE_SIZE);
        ctx.stroke();
      }

      // Main Corridor Architectural Markings
      ctx.fillStyle = '#EBF6F5';
      ctx.fillRect(TILE_SIZE, 13 * TILE_SIZE, (HOSPITAL_GRID_COLS - 2) * TILE_SIZE, 3 * TILE_SIZE);
      ctx.fillRect(12 * TILE_SIZE, TILE_SIZE, 2 * TILE_SIZE, (HOSPITAL_GRID_ROWS - 2) * TILE_SIZE);
      ctx.fillRect(33 * TILE_SIZE, TILE_SIZE, 2 * TILE_SIZE, (HOSPITAL_GRID_ROWS - 2) * TILE_SIZE);

      // Corridor directional centerlines (Project Hospital aesthetic)
      ctx.strokeStyle = '#B8D8D6';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(TILE_SIZE * 2, 14.5 * TILE_SIZE);
      ctx.lineTo((HOSPITAL_GRID_COLS - 2) * TILE_SIZE, 14.5 * TILE_SIZE);
      ctx.stroke();
      ctx.setLineDash([]);

      // Corridor Wayfinding Text
      ctx.fillStyle = '#4B6B73';
      ctx.font = '700 10.5px "Times New Roman", Times, Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText('PANDORAS BOX THE GAME — VICTORIA PEDIATRIC HOSPITAL', 2 * TILE_SIZE, 14.8 * TILE_SIZE);
      ctx.textAlign = 'right';
      ctx.fillText('PEDIATRIC DIALYSIS, PICU & NEPHRO-PATHOLOGY WING', (HOSPITAL_GRID_COLS - 2) * TILE_SIZE, 14.8 * TILE_SIZE);

      // Draw All Rooms
      for (const room of ALL_ROOMS) {
        const dept = getDepartmentById(room.departmentId);
        const rx = room.x * TILE_SIZE;
        const ry = room.y * TILE_SIZE;
        const rw = room.w * TILE_SIZE;
        const rh = room.h * TILE_SIZE;
        const isSelected = selectedRoomId === room.id;
        const isHovered = hoveredRoomId === room.id;
        const isDeptFocused = focusedDepartment === room.departmentId;

        // Room Floor Tint
        ctx.fillStyle = dept.floorTint;
        ctx.fillRect(rx, ry, rw, rh);

        // Subtle floor grid inside room
        ctx.strokeStyle = 'rgba(15, 37, 55, 0.04)';
        ctx.lineWidth = 0.5;
        for (let x = rx; x <= rx + rw; x += TILE_SIZE) {
          ctx.beginPath();
          ctx.moveTo(x, ry);
          ctx.lineTo(x, ry + rh);
          ctx.stroke();
        }
        for (let y = ry; y <= ry + rh; y += TILE_SIZE) {
          ctx.beginPath();
          ctx.moveTo(rx, y);
          ctx.lineTo(rx + rw, y);
          ctx.stroke();
        }

        // Top Accent Trim Bar inside room
        ctx.fillStyle = dept.accentHex;
        ctx.globalAlpha = isSelected || isDeptFocused ? 0.9 : 0.72;
        ctx.fillRect(rx, ry, rw, 4);
        ctx.globalAlpha = 1;

        // Draw room medical equipment
        for (const eq of room.equipment) {
          drawEquipment(ctx, eq, room, dept.accentHex);
        }

        // Draw stationary/subtle animated physician/staff marker in room
        const staffOffsetX = Math.sin(animTickRef.current * 0.7 + room.x) * 3;
        const staffX = rx + 18 + staffOffsetX;
        const staffY = ry + rh - 16;
        ctx.beginPath();
        ctx.arc(staffX, staffY, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#0F2537';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Tiny teal collar dot for doctor coat
        ctx.beginPath();
        ctx.arc(staffX, staffY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = dept.accentHex;
        ctx.fill();

        // Architectural Walls
        ctx.strokeStyle = isSelected ? '#0D7A6F' : isHovered ? '#334155' : '#475569';
        ctx.lineWidth = isSelected ? 3 : isHovered ? 2.2 : 1.8;
        ctx.strokeRect(rx, ry, rw, rh);

        // Door Opening Gap on wall
        const dx = room.doorX * TILE_SIZE;
        const dy = room.doorY * TILE_SIZE;
        ctx.fillStyle = '#EBF6F5';
        if (Math.abs(dy - (ry + rh)) < 4 || Math.abs(dy - ry) < 4) {
          ctx.fillRect(dx - 11, dy - 3, 22, 6);
        } else {
          ctx.fillRect(dx - 3, dy - 11, 6, 22);
        }

        // Room Header Label
        ctx.fillStyle = '#0F2537';
        ctx.font = '700 11px "Times New Roman", Times, Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText(room.name, rx + 7, ry + 16);

        // Room Short Code + Upgrade Indicator
        const deptUpgradesInstalled = dept.upgrades.filter((u) => installedUpgrades.includes(u.id)).length;
        ctx.fillStyle = dept.accentHex;
        ctx.font = '700 9.5px "Times New Roman", Times, Georgia, serif';
        ctx.textAlign = 'right';
        ctx.fillText(
          deptUpgradesInstalled > 0 ? `${room.shortCode} +` : room.shortCode,
          rx + rw - 6,
          ry + 16
        );
      }

      // Outer Hospital Perimeter Wall
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(0, 0, mapWidth, mapHeight);

      // Draw Active Patients on Floorplan
      for (const p of patients) {
        if (p.status === 'DISCHARGED' || p.status === 'DECEASED') continue;
        const px = p.x * TILE_SIZE;
        const py = p.y * TILE_SIZE;
        const isSelected = selectedPatientId === p.instanceId;
        const isHovered = hoveredPatientId === p.instanceId;

        const acuityColor =
          p.stability < 40 || p.caseData.acuity === 'CRITICAL'
            ? '#C81E1E'
            : p.caseData.acuity === 'URGENT'
              ? '#B45309'
              : '#047857';

        // Selection ring
        if (isSelected) {
          const pulseRadius = 17 + Math.sin(animTickRef.current * 2.5) * 2;
          ctx.beginPath();
          ctx.arc(px, py, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = '#0D7A6F';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }

        // Shadow
        ctx.beginPath();
        ctx.arc(px + 1.5, py + 2, 11, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15, 37, 55, 0.18)';
        ctx.fill();

        // Patient Body Circle
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#0F2537' : '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = acuityColor;
        ctx.lineWidth = isSelected || isHovered ? 3 : 2.4;
        ctx.stroke();

        // Patient Initials
        const initials = p.caseData.patientProfile.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2);
        ctx.fillStyle = isSelected ? '#FFFFFF' : '#0F2537';
        ctx.font = '700 9.5px "Times New Roman", Times, Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(initials, px, py + 0.5);
        ctx.textBaseline = 'alphabetic';

        // Mini Stability Bar right below patient token
        const barW = 24;
        const barH = 3.5;
        ctx.fillStyle = '#D7EAE9';
        ctx.fillRect(px - barW / 2, py + 13, barW, barH);
        ctx.fillStyle = p.stability < 40 ? '#C81E1E' : p.stability < 70 ? '#D97706' : '#059669';
        ctx.fillRect(px - barW / 2, py + 13, (barW * Math.max(0, Math.min(100, p.stability))) / 100, barH);

        // Live Countdown Timer beneath stability bar
        const reqTx = p.caseData.treatments.filter((tr) => tr.isRequired);
        const isCaseStabilized =
          p.diagnosisLocked &&
          reqTx.length > 0 &&
          reqTx.every((tr) => p.appliedTreatments.includes(tr.id));
        const secsLeft = Math.max(0, Math.ceil(p.timeRemainingSec));
        const mmss = `${String(Math.floor(secsLeft / 60)).padStart(2, '0')}:${String(secsLeft % 60).padStart(2, '0')}`;
        const timerBadgeText = isCaseStabilized ? 'OK' : mmss;
        ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        const timerW = ctx.measureText(timerBadgeText).width + 6;
        ctx.fillStyle = 'rgba(252, 255, 254, 0.92)';
        ctx.beginPath();
        ctx.roundRect(px - timerW / 2, py + 18, timerW, 11, 2.5);
        ctx.fill();
        ctx.fillStyle = isCaseStabilized
          ? '#047857'
          : secsLeft <= 30
            ? '#C81E1E'
            : secsLeft <= 60
              ? '#B45309'
              : '#1E3B3F';
        ctx.textAlign = 'center';
        ctx.fillText(timerBadgeText, px, py + 26.2);

        // Nameplate when hovered or selected
        if (isSelected || isHovered) {
          const label = `${p.caseData.patientProfile.name} · ${Math.round(p.stability)}% · ${isCaseStabilized ? 'STABILIZED' : mmss}`;
          ctx.font = '700 11px "Times New Roman", Times, Georgia, serif';
          const tw = ctx.measureText(label).width + 14;
          ctx.fillStyle = '#0F2537';
          ctx.beginPath();
          ctx.roundRect(px - tw / 2, py - 32, tw, 18, 4);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText(label, px, py - 19);
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [patients, selectedPatientId, selectedRoomId, hoveredPatientId, hoveredRoomId, focusedDepartment, zoom, pan, installedUpgrades, mapWidth, mapHeight]);

  const activePatientsCount = patients.filter((p) => p.status !== 'DISCHARGED' && p.status !== 'DECEASED').length;

  return (
    <div className="flex flex-col h-full bg-[#DCEFF0] relative select-none overflow-hidden">
      {/* Department Quick-Focus & Simulation Toolbar */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-[#FCFFFE] border-b border-[#CFE3E2] shrink-0 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onFocusDepartment('ALL')}
            className={`px-2.5 py-1.5 sm:py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              focusedDepartment === 'ALL'
                ? 'bg-[#0F2537] text-white'
                : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F2537]'
            }`}
          >
            {t(lang, 'allDepts')}
          </button>
          {DEPARTMENTS.map((dept) => {
            const deptCount = patients.filter(
              (p) => p.currentDepartment === dept.id && p.status !== 'DISCHARGED' && p.status !== 'DECEASED'
            ).length;
            const isActive = focusedDepartment === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => onFocusDepartment(dept.id)}
                className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#0D7A6F] text-white'
                    : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F2537]'
                }`}
              >
                <span>{dept.shortCode}</span>
                {deptCount > 0 && (
                  <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-white/90' : 'text-[#0D7A6F] font-semibold'}`}>
                    {deptCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 sm:pl-3 border-l border-[#E2E8F0]">
          {/* Speed Controls */}
          <div className="flex items-center bg-[#F1F5F9] rounded-md p-0.5">
            <button
              type="button"
              onClick={() => onChangeSimSpeed(0)}
              title={t(lang, 'pause')}
              className={`p-1.5 rounded text-xs transition-colors cursor-pointer ${
                simSpeed === 0 ? 'bg-white text-[#0F2537] shadow-xs' : 'text-[#64748B] hover:text-[#0F2537]'
              }`}
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeSimSpeed(1)}
              title="1x Speed"
              className={`px-2 py-1 rounded text-xs font-mono font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                simSpeed === 1 ? 'bg-white text-[#0D7A6F] shadow-xs' : 'text-[#64748B] hover:text-[#0F2537]'
              }`}
            >
              <Play className="w-3 h-3" />
              <span>1x</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeSimSpeed(2)}
              title="2x Speed"
              className={`px-2 py-1 rounded text-xs font-mono font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                simSpeed === 2 ? 'bg-white text-[#0D7A6F] shadow-xs' : 'text-[#64748B] hover:text-[#0F2537]'
              }`}
            >
              <FastForward className="w-3 h-3" />
              <span>2x</span>
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.22, +(z - 0.14).toFixed(2)))}
              title={t(lang, 'zoomOut')}
              className="p-1.5 rounded-md text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F2537] cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => fitViewToDepartment('ALL')}
              title={t(lang, 'resetView')}
              className="p-1.5 rounded-md text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F2537] cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.85, +(z + 0.14).toFixed(2)))}
              title={t(lang, 'zoomIn')}
              className="p-1.5 rounded-md text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F2537] cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Architectural Floorplan Canvas */}
      <div
        ref={containerRef}
        className={`flex-1 relative overflow-hidden touch-none ${
          isDragging ? 'cursor-grabbing' : hoveredPatientId || hoveredRoomId ? 'cursor-pointer' : 'cursor-grab'
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => setIsDragging(false)}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          setIsDragging(false);
          touchStateRef.current.mode = 'none';
        }}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* Subtle Bottom-Left Floor Legend (Compact on mobile, full on desktop) */}
        <div className="absolute bottom-3 left-2.5 sm:left-3 bg-white/95 backdrop-blur-xs border border-[#DCE4EC] rounded-lg px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs text-[#475569] flex items-center gap-2 sm:gap-3 pointer-events-none max-w-[55vw] sm:max-w-none truncate">
          <span className="font-semibold text-[#0F2537] truncate">Pandoras Box The Game</span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span className="hidden sm:inline tabular-nums">{DEPARTMENTS.length} Pediatric Wings</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums shrink-0">{activePatientsCount} Active</span>
          <span className="hidden md:inline" aria-hidden="true">·</span>
          <span className="hidden md:inline">Tap child to diagnose or pinch to zoom</span>
        </div>
      </div>
    </div>
  );
};
