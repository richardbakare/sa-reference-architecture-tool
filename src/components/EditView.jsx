import { useState, useEffect, useRef } from 'react';
import { Save, X, Plus, Trash2, Copy } from 'lucide-react';
import { createArchitecture, createSystem, createConnection, validateArchitecture } from '../utils/dataModel';
import { generateMermaidCode, copyToClipboard } from '../utils/mermaidGenerator';
import { renderArchitectureCanvas } from '../utils/canvasRenderer';

const EditView = ({ architecture, onSave, onCancel }) => {
  const [formData, setFormData] = useState(() => 
    architecture ? { ...architecture } : createArchitecture()
  );
  const [newSystem, setNewSystem] = useState({ name: '', type: 'internal' });
  const [newConnection, setNewConnection] = useState({
    from: '',
    to: '',
    api: '',
    request: '',
    response: '',
    direction: 'forward'
  });
  const [errors, setErrors] = useState([]);
  const [mermaidCode, setMermaidCode] = useState('');
  const canvasRef = useRef(null);

  const isEditing = Boolean(architecture);

  // Update Mermaid code and canvas when formData changes
  useEffect(() => {
    const code = generateMermaidCode(formData);
    setMermaidCode(code);
    
    if (canvasRef.current) {
      renderArchitectureCanvas(canvasRef.current, formData);
    }
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      updated: new Date().toISOString()
    }));
  };

  const handleAddSystem = () => {
    if (!newSystem.name.trim()) return;
    
    const system = createSystem(newSystem);
    setFormData(prev => ({
      ...prev,
      systems: [...prev.systems, system],
      updated: new Date().toISOString()
    }));
    setNewSystem({ name: '', type: 'internal' });
  };

  const handleRemoveSystem = (systemId) => {
    setFormData(prev => ({
      ...prev,
      systems: prev.systems.filter(s => s.id !== systemId),
      connections: prev.connections.filter(c => c.from !== systemId && c.to !== systemId),
      updated: new Date().toISOString()
    }));
  };

  const handleAddConnection = () => {
    if (!newConnection.from || !newConnection.to || !newConnection.api.trim()) return;
    
    const connection = createConnection(newConnection);
    setFormData(prev => ({
      ...prev,
      connections: [...prev.connections, connection],
      updated: new Date().toISOString()
    }));
    setNewConnection({
      from: '',
      to: '',
      api: '',
      request: '',
      response: '',
      direction: 'forward'
    });
  };

  const handleRemoveConnection = (connectionId) => {
    setFormData(prev => ({
      ...prev,
      connections: prev.connections.filter(c => c.id !== connectionId),
      updated: new Date().toISOString()
    }));
  };

  const handleSave = () => {
    const validation = validateArchitecture(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    setErrors([]);
    onSave(formData);
  };

  const handleCopyMermaid = async () => {
    const result = await copyToClipboard(mermaidCode);
    if (result.success) {
      alert('Mermaid code copied to clipboard!');
    } else {
      alert('Failed to copy to clipboard');
    }
  };

  const getSystemName = (systemId) => {
    const system = formData.systems.find(s => s.id === systemId);
    return system ? system.name : 'Unknown System';
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {isEditing ? 'Edit Architecture' : 'New Architecture'}
        </h1>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <X size={20} />
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Save size={20} />
            Save
          </button>
        </div>
      </div>

      {/* Validation Errors */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          <strong>Please fix the following errors:</strong>
          <ul className="mt-2 list-disc list-inside">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column - Forms */}
        <div className="space-y-6">
          {/* Architecture Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Architecture Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Architecture Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter architecture name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={formData.customer}
                  onChange={(e) => handleInputChange('customer', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Author
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => handleInputChange('author', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter author name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter architecture description"
                />
              </div>
            </div>
          </div>

          {/* Systems Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Systems</h2>
            
            {/* Existing Systems */}
            {formData.systems.length > 0 && (
              <div className="space-y-2 mb-4">
                {formData.systems.map((system) => (
                  <div key={system.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{system.name}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        system.type === 'internal' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {system.type}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveSystem(system.id)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add New System */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newSystem.name}
                onChange={(e) => setNewSystem(prev => ({ ...prev, name: e.target.value }))}
                placeholder="System name"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <select
                value={newSystem.type}
                onChange={(e) => setNewSystem(prev => ({ ...prev, type: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="internal">Internal</option>
                <option value="external">External</option>
              </select>
              <button
                onClick={handleAddSystem}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg flex items-center gap-1"
              >
                <Plus size={16} />
                Add
              </button>
            </div>
          </div>

          {/* Connections Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">API Connections</h2>
            
            {/* Existing Connections */}
            {formData.connections.length > 0 && (
              <div className="space-y-3 mb-4">
                {formData.connections.map((connection) => (
                  <div key={connection.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-sm">
                        {getSystemName(connection.from)} → {getSystemName(connection.to)}
                      </div>
                      <button
                        onClick={() => handleRemoveConnection(connection.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="text-sm text-gray-600">
                      <div><strong>API:</strong> {connection.api}</div>
                      {connection.request && <div><strong>Request:</strong> {connection.request}</div>}
                      {connection.response && <div><strong>Response:</strong> {connection.response}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add New Connection */}
            {formData.systems.length >= 2 ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newConnection.from}
                    onChange={(e) => setNewConnection(prev => ({ ...prev, from: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">From System</option>
                    {formData.systems.map(system => (
                      <option key={system.id} value={system.id}>{system.name}</option>
                    ))}
                  </select>
                  <select
                    value={newConnection.to}
                    onChange={(e) => setNewConnection(prev => ({ ...prev, to: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">To System</option>
                    {formData.systems.map(system => (
                      <option key={system.id} value={system.id}>{system.name}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={newConnection.api}
                  onChange={(e) => setNewConnection(prev => ({ ...prev, api: e.target.value }))}
                  placeholder="API endpoint (e.g., POST /api/orders)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newConnection.request}
                    onChange={(e) => setNewConnection(prev => ({ ...prev, request: e.target.value }))}
                    placeholder="Request payload (optional)"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <input
                    type="text"
                    value={newConnection.response}
                    onChange={(e) => setNewConnection(prev => ({ ...prev, response: e.target.value }))}
                    placeholder="Response payload (optional)"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button
                  onClick={handleAddConnection}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Plus size={16} />
                  Add Connection
                </button>
              </div>
            ) : (
              <div className="text-gray-500 text-sm text-center py-4">
                Add at least 2 systems to create connections
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Preview & Export */}
        <div className="space-y-6">
          {/* Canvas Preview */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Visual Preview</h2>
            <canvas
              ref={canvasRef}
              width={600}
              height={400}
              className="w-full border border-gray-200 rounded-lg"
            />
          </div>

          {/* Mermaid Code Export */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Mermaid Code</h2>
              <button
                onClick={handleCopyMermaid}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors"
              >
                <Copy size={16} />
                Copy to Clipboard
              </button>
            </div>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
              {mermaidCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditView;
