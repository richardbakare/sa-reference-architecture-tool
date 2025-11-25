// Mermaid code generation utilities

export const generateMermaidCode = (architecture) => {
  if (!architecture.systems.length) {
    return '// Add systems to generate diagram';
  }

  let mermaidCode = 'graph LR\n';
  
  // Define systems
  architecture.systems.forEach(system => {
    const systemId = `sys${system.id.replace(/[^a-zA-Z0-9]/g, '')}`;
    if (system.type === 'internal') {
      mermaidCode += `    ${systemId}[${system.name}]\n`;
    } else {
      mermaidCode += `    ${systemId}(${system.name})\n`;
    }
  });
  
  // Add empty line if there are connections
  if (architecture.connections.length > 0) {
    mermaidCode += '\n';
  }
  
  // Define connections
  architecture.connections.forEach(connection => {
    const fromSystem = architecture.systems.find(s => s.id === connection.from);
    const toSystem = architecture.systems.find(s => s.id === connection.to);
    
    if (fromSystem && toSystem) {
      const fromId = `sys${fromSystem.id.replace(/[^a-zA-Z0-9]/g, '')}`;
      const toId = `sys${toSystem.id.replace(/[^a-zA-Z0-9]/g, '')}`;
      
      // Build label
      let label = connection.api;
      if (connection.request && connection.request.trim()) {
        label += `<br/>Req: ${connection.request}`;
      }
      if (connection.response && connection.response.trim()) {
        label += `<br/>Res: ${connection.response}`;
      }
      
      // Choose arrow type based on direction
      const arrow = connection.direction === 'bidirectional' ? '<-->' : '-->';
      
      mermaidCode += `    ${fromId} ${arrow}|${label}| ${toId}\n`;
    }
  });
  
  return mermaidCode;
};

export const copyToClipboard = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return { success: true };
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (successful) {
        return { success: true };
      } else {
        throw new Error('Copy command failed');
      }
    }
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return { success: false, error: error.message };
  }
};
