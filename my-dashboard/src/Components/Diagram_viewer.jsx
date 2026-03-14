import { useState } from "react";

const DiagramViewer = ({ image, components, selectedId }) => {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState(false);

  const selected = components.find(c => c.id === selectedId);

  const zoom = v => setScale(s => Math.min(3, Math.max(0.5, s + v)));
  const reset = () => { setScale(1); setPos({ x: 0, y: 0 }); };

  const move = e => drag && setPos({ x: e.clientX, y: e.clientY });

  if (!image) return <div className="h-96 flex items-center justify-center border">Upload Image</div>;

  return (
    <div className="relative h-[500px] border overflow-hidden bg-gray-200">

      <div className="controls">
            <button onClick={() => zoom(0.2)}>Zoom +</button>
            <button onClick={() => zoom(-0.2)}>Zoom -</button>
            <button onClick={reset}>Reset</button>
      </div>

      <div
        className="viewer-container"
        onMouseDown={() => setDrag(true)}
        onMouseUp={() => setDrag(false)}
        onMouseMove={move}
      >
        <div style={{ transform: `translate(${pos.x}px,${pos.y}px) scale(${scale})` }} className="relative">

          <img src={image} alt="diagram" />

          {selected && (
            <div
              className="absolute border-4 border-yellow-400"
              style={{
                left: selected.x,
                top: selected.y,
                width: selected.width,
                height: selected.height
              }}
            />
          )}

        </div>
      </div>
    </div>
  );
};

export default DiagramViewer;       