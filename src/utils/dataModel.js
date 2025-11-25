// Data model utilities and factory functions

export const createArchitecture = (data = {}) => {
  const now = new Date().toISOString();
  const id = data.id || `arch_${Date.now()}`;
  
  return {
    id,
    name: data.name || '',
    customer: data.customer || '',
    description: data.description || '',
    author: data.author || '',
    created: data.created || now,
    updated: data.updated || now,
    systems: data.systems || [],
    connections: data.connections || []
  };
};

export const createSystem = (data = {}) => {
  return {
    id: data.id || `sys_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: data.name || '',
    type: data.type || 'internal' // 'internal' or 'external'
  };
};

export const createConnection = (data = {}) => {
  return {
    id: data.id || `conn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    from: data.from || '',
    to: data.to || '',
    api: data.api || '',
    request: data.request || '',
    response: data.response || '',
    direction: data.direction || 'forward' // 'forward' or 'bidirectional'
  };
};

export const validateArchitecture = (architecture) => {
  const errors = [];
  
  if (!architecture.name || architecture.name.trim() === '') {
    errors.push('Architecture name is required');
  }
  
  // Validate systems
  architecture.systems.forEach((system, index) => {
    if (!system.name || system.name.trim() === '') {
      errors.push(`System ${index + 1} name is required`);
    }
    if (!['internal', 'external'].includes(system.type)) {
      errors.push(`System ${index + 1} must have type 'internal' or 'external'`);
    }
  });
  
  // Validate connections
  architecture.connections.forEach((connection, index) => {
    if (!connection.from || !connection.to) {
      errors.push(`Connection ${index + 1} must have both 'from' and 'to' systems`);
    }
    if (!connection.api || connection.api.trim() === '') {
      errors.push(`Connection ${index + 1} API endpoint is required`);
    }
    
    // Check if referenced systems exist
    const systemIds = architecture.systems.map(s => s.id);
    if (connection.from && !systemIds.includes(connection.from)) {
      errors.push(`Connection ${index + 1} references unknown 'from' system`);
    }
    if (connection.to && !systemIds.includes(connection.to)) {
      errors.push(`Connection ${index + 1} references unknown 'to' system`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const duplicateArchitecture = (architecture) => {
  const duplicate = createArchitecture({
    ...architecture,
    id: undefined, // Will generate new ID
    name: `${architecture.name} (Copy)`,
    created: undefined, // Will use current time
    updated: undefined // Will use current time
  });
  
  return duplicate;
};

export const getArchitectureStats = (architecture) => {
  return {
    systemCount: architecture.systems.length,
    connectionCount: architecture.connections.length,
    internalSystemCount: architecture.systems.filter(s => s.type === 'internal').length,
    externalSystemCount: architecture.systems.filter(s => s.type === 'external').length
  };
};
