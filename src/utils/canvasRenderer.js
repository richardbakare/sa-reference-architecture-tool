// Canvas rendering utilities for architecture preview

export const renderArchitectureCanvas = (canvas, architecture) => {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  // Clear canvas with light background
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, width, height);
  
  if (!architecture.systems.length) {
    // Show empty state message
    ctx.fillStyle = '#64748b';
    ctx.font = '16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Add systems to see diagram', width / 2, height / 2);
    return;
  }
  
  // Calculate layout
  const padding = 60;
  const systemWidth = 140;
  const systemHeight = 60;
  const systems = architecture.systems;
  
  // Calculate positions for systems
  const systemPositions = new Map();
  const availableWidth = width - (2 * padding);
  const spacing = systems.length > 1 ? availableWidth / (systems.length - 1) : 0;
  
  systems.forEach((system, index) => {
    let x, y;
    if (systems.length === 1) {
      x = width / 2 - systemWidth / 2;
    } else {
      x = padding + (index * spacing) - systemWidth / 2;
    }
    y = height / 2 - systemHeight / 2;
    
    systemPositions.set(system.id, { x, y, width: systemWidth, height: systemHeight });
  });
  
  // Draw connections first (so they appear behind systems)
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2;
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  
  architecture.connections.forEach(connection => {
    const fromPos = systemPositions.get(connection.from);
    const toPos = systemPositions.get(connection.to);
    
    if (fromPos && toPos) {
      const fromCenterX = fromPos.x + fromPos.width / 2;
      const fromCenterY = fromPos.y + fromPos.height / 2;
      const toCenterX = toPos.x + toPos.width / 2;
      const toCenterY = toPos.y + toPos.height / 2;
      
      // Draw line
      ctx.beginPath();
      ctx.moveTo(fromCenterX, fromCenterY);
      ctx.lineTo(toCenterX, toCenterY);
      ctx.stroke();
      
      // Draw arrow head
      const angle = Math.atan2(toCenterY - fromCenterY, toCenterX - fromCenterX);
      const arrowLength = 10;
      const arrowAngle = Math.PI / 6;
      
      ctx.beginPath();
      ctx.moveTo(toCenterX, toCenterY);
      ctx.lineTo(
        toCenterX - arrowLength * Math.cos(angle - arrowAngle),
        toCenterY - arrowLength * Math.sin(angle - arrowAngle)
      );
      ctx.moveTo(toCenterX, toCenterY);
      ctx.lineTo(
        toCenterX - arrowLength * Math.cos(angle + arrowAngle),
        toCenterY - arrowLength * Math.sin(angle + arrowAngle)
      );
      ctx.stroke();
      
      // Draw API label at midpoint
      const midX = (fromCenterX + toCenterX) / 2;
      const midY = (fromCenterY + toCenterY) / 2 - 10;
      
      ctx.fillStyle = '#1e40af';
      ctx.fillText(connection.api, midX, midY);
    }
  });
  
  // Draw systems on top
  systems.forEach(system => {
    const pos = systemPositions.get(system.id);
    if (!pos) return;
    
    // Set colors based on system type
    if (system.type === 'internal') {
      ctx.fillStyle = '#dbeafe'; // Light blue fill
      ctx.strokeStyle = '#3b82f6'; // Blue border
    } else {
      ctx.fillStyle = '#fef3c7'; // Light yellow fill
      ctx.strokeStyle = '#f59e0b'; // Orange border
    }
    
    // Draw system box
    ctx.lineWidth = 2;
    ctx.fillRect(pos.x, pos.y, pos.width, pos.height);
    ctx.strokeRect(pos.x, pos.y, pos.width, pos.height);
    
    // Draw system name
    ctx.fillStyle = '#1f2937';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      system.name,
      pos.x + pos.width / 2,
      pos.y + pos.height / 2 + 5
    );
  });
  
  // Draw legend
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748b';
  ctx.fillText('Blue = Internal, Yellow = External', 10, height - 10);
};
