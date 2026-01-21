import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export const ContributorNetwork = ({ data }) => {
  const canvasRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    if (!data || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Initialize node positions
    const nodes = data.nodes.map((node, index) => {
      const angle = (index / data.nodes.length) * 2 * Math.PI;
      const radius = Math.min(width, height) * 0.35;
      return {
        ...node,
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
      };
    });

    let animationId;

    const simulate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw links
      if (data.links) {
        data.links.forEach(link => {
          const source = nodes.find(n => n.id === link.source);
          const target = nodes.find(n => n.id === link.target);
          
          if (source && target) {
            ctx.beginPath();
            ctx.moveTo(source.x, source.y);
            ctx.lineTo(target.x, target.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 + (link.strength / 20)})`;
            ctx.lineWidth = 1 + (link.strength / 5);
            ctx.stroke();
          }
        });
      }

      // Draw nodes
      nodes.forEach(node => {
        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size / 2, 0, 2 * Math.PI);
        
        // Gradient fill
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.size / 2
        );
        gradient.addColorStop(0, 'rgba(139, 92, 246, 0.8)');
        gradient.addColorStop(1, 'rgba(236, 72, 153, 0.6)');
        ctx.fillStyle = gradient;
        ctx.fill();

        // Border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        ctx.fillStyle = 'white';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(node.name.substring(0, 10), node.x, node.y + node.size / 2 + 15);
      });

      // Simple physics simulation
      nodes.forEach((node, i) => {
        // Apply forces
        let fx = 0, fy = 0;

        // Center attraction
        const dx = width / 2 - node.x;
        const dy = height / 2 - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0) {
          fx += (dx / dist) * 0.1;
          fy += (dy / dist) * 0.1;
        }

        // Repulsion from other nodes
        nodes.forEach((other, j) => {
          if (i !== j) {
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 0 && dist < 100) {
              const force = 50 / (dist * dist);
              fx += (dx / dist) * force;
              fy += (dy / dist) * force;
            }
          }
        });

        // Update velocity and position
        node.vx = (node.vx + fx) * 0.9;
        node.vy = (node.vy + fy) * 0.9;
        node.x += node.vx;
        node.y += node.vy;
      });

      animationId = requestAnimationFrame(simulate);
    };

    simulate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [data]);

  if (!data || !data.nodes || data.nodes.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-2xl font-bold text-white mb-6">
        🕸️ Contributor Network
      </h3>
      
      <div className="text-white/70 text-sm mb-4">
        Nodes represent contributors. Connections show collaboration in the same time periods.
      </div>

      <div className="bg-black/30 rounded-xl overflow-hidden">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="w-full h-auto"
          style={{ maxHeight: '600px' }}
        />
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 text-sm text-white/70">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
          <span>Contributor</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-purple-500/50"></div>
          <span>Collaboration Link</span>
        </div>
      </div>
    </motion.div>
  );
};
