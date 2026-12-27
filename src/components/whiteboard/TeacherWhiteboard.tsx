import { useEffect, useRef, useState, useCallback } from 'react';
import {
  ChevronDown,
  Eraser,
  Highlighter,
  MousePointer,
  Pen,
  PenLine,
  PenTool,
  RotateCcw,
  Sparkles,
  Trash2,
  Undo2,
} from 'lucide-react';

export type WhiteboardTool = 'cursor' | 'highlighter' | 'red' | 'blue' | 'eraser';

interface TeacherWhiteboardProps {
  active: boolean;
}

export function TeacherWhiteboard({ active }: TeacherWhiteboardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tool, setTool] = useState<WhiteboardTool>('highlighter');
  const [collapsed, setCollapsed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [undoStack, setUndoStack] = useState<ImageData[]>([]);

  // Setup high-DPI canvas matching the full viewport
  useEffect(() => {
    if (!active) {
      setUndoStack([]);
      setIsDrawing(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Preserve existing drawings on resize
      let prevData: ImageData | null = null;
      if (canvas.width > 0 && canvas.height > 0) {
        try {
          prevData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        } catch {
          // ignore read error
        }
      }

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      if (prevData) {
        try {
          ctx.putImageData(prevData, 0, 0);
        } catch {
          // ignore write error
        }
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [active]);

  // Keyboard shortcut: Ctrl+Z / Cmd+Z to undo
  useEffect(() => {
    if (!active) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, undoStack]);

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    try {
      const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setUndoStack((prev) => [...prev.slice(-15), snapshot]);
    } catch {
      // ignore snapshot error
    }
  }, []);

  const handleUndo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || undoStack.length === 0) return;

    const last = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    ctx.putImageData(last, 0, 0);
  }, [undoStack]);

  const handleClear = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    saveSnapshot();
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }, [saveSnapshot]);

  // Pointer event handlers for drawing
  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (tool === 'cursor') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Capture pointer
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore capture errors
    }

    saveSnapshot();
    setIsDrawing(true);

    const { x, y } = getCanvasCoords(e);

    ctx.beginPath();
    ctx.moveTo(x, y);

    if (tool === 'highlighter') {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.44)';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = 'multiply';
    } else if (tool === 'red') {
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = 'source-over';
    } else if (tool === 'blue') {
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = 'source-over';
    } else if (tool === 'eraser') {
      ctx.lineWidth = 32;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = 'destination-out';
    }

    // Immediate dot on tap/click
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || tool === 'cursor') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { x, y } = getCanvasCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.closePath();
  };

  if (!active) return null;

  return (
    <>
      {/* Full-screen Whiteboard Drawing Canvas */}
      <canvas
        ref={canvasRef}
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        className={`fixed inset-0 z-40 select-none ${
          tool === 'cursor' ? 'pointer-events-none' : 'pointer-events-auto cursor-crosshair'
        }`}
        style={{ touchAction: 'none' }}
      />

      {/* Floating Teacher Whiteboard Toolbar in Bottom Right */}
      <aside
        aria-label="Ders Tahtası Çizim Araçları"
        className="fixed bottom-5 right-5 z-50 select-none"
      >
        {collapsed ? (
          /* Collapsed Pill Button */
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            title="Çizim araçlarını aç"
            className="btn-tactile flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 text-sm font-bold text-slate-800 shadow-2xl backdrop-blur-md transition-all hover:bg-slate-50 hover:shadow-emerald-950/20 cursor-pointer"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
              <PenTool className="h-4 w-4" />
            </div>
            <span>Tahta Kalemi</span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                tool === 'highlighter'
                  ? 'bg-amber-400'
                  : tool === 'red'
                  ? 'bg-rose-500'
                  : tool === 'blue'
                  ? 'bg-blue-600'
                  : tool === 'eraser'
                  ? 'bg-purple-500'
                  : 'bg-slate-400'
              }`}
            />
          </button>
        ) : (
          /* Expanded Whiteboard Dock */
          <div className="animate-fade-up flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-2xl backdrop-blur-md ring-1 ring-black/5">
            {/* 1. Cursor / Navigation Mode */}
            <button
              type="button"
              onClick={() => setTool('cursor')}
              title="Gezinme / Tıklama Modu (Sayfada tıklayabilir ve kaydırabilirsiniz)"
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                tool === 'cursor'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <MousePointer className="h-4 w-4" />
              <span className="hidden sm:inline">Gezin</span>
            </button>

            <div className="h-5 w-px bg-slate-200 mx-0.5" />

            {/* 2. Yellow Highlighter (Fosforlu Kalem) */}
            <button
              type="button"
              onClick={() => setTool('highlighter')}
              title="Sarı Fosforlu Kalem (Yazıların üzerini vurgulayın)"
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                tool === 'highlighter'
                  ? 'bg-amber-100 text-amber-900 ring-2 ring-amber-400 shadow-xs'
                  : 'text-slate-700 hover:bg-amber-50'
              }`}
            >
              <Highlighter className="h-4 w-4 text-amber-500" />
              <span className="hidden md:inline">Fosforlu</span>
            </button>

            {/* 3. Red Pen (Kırmızı Çizim Kalemi) */}
            <button
              type="button"
              onClick={() => setTool('red')}
              title="Kırmızı Çizim Kalemi (Not alın, daire içine alın)"
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                tool === 'red'
                  ? 'bg-rose-100 text-rose-900 ring-2 ring-rose-400 shadow-xs'
                  : 'text-slate-700 hover:bg-rose-50'
              }`}
            >
              <PenLine className="h-4 w-4 text-rose-600" />
              <span className="hidden md:inline">Kırmızı</span>
            </button>

            {/* 4. Blue Pen (Mavi Çizim Kalemi) */}
            <button
              type="button"
              onClick={() => setTool('blue')}
              title="Mavi Çizim Kalemi (Cümle altı çizin, açıklama yazın)"
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                tool === 'blue'
                  ? 'bg-blue-100 text-blue-900 ring-2 ring-blue-400 shadow-xs'
                  : 'text-slate-700 hover:bg-blue-50'
              }`}
            >
              <Pen className="h-4 w-4 text-blue-600" />
              <span className="hidden md:inline">Mavi</span>
            </button>

            {/* 5. Eraser (Silgi) */}
            <button
              type="button"
              onClick={() => setTool('eraser')}
              title="Silgi (Çizimleri silin)"
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                tool === 'eraser'
                  ? 'bg-purple-100 text-purple-900 ring-2 ring-purple-400 shadow-xs'
                  : 'text-slate-700 hover:bg-purple-50'
              }`}
            >
              <Eraser className="h-4 w-4 text-purple-600" />
              <span className="hidden md:inline">Silgi</span>
            </button>

            <div className="h-5 w-px bg-slate-200 mx-0.5" />

            {/* 6. Undo */}
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              title="Son çizimi geri al (Ctrl+Z)"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            >
              <Undo2 className="h-4 w-4" />
            </button>

            {/* 7. Clear All (Ekranı Temizle) */}
            <button
              type="button"
              onClick={handleClear}
              title="Ekranı Temizle"
              className="flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Ekranı Temizle</span>
            </button>

            {/* 8. Collapse Toolbar */}
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              title="Araç çubuğunu küçült"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
