import { useState } from 'react';
import { Plus, Search, Edit2, Copy, Trash2 } from 'lucide-react';
import { getArchitectureStats } from '../utils/dataModel';

const ListView = ({ architectures, onNew, onEdit, onDuplicate, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter architectures based on search term
  const filteredArchitectures = architectures.filter(arch => 
    arch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    arch.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    arch.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>Reference Architecture Manager</h1>
          <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>Manage and generate Mermaid diagrams for your reference architectures</p>
        </div>
        <button
          onClick={onNew}
          className="btn btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Plus size={20} />
          New Architecture
        </button>
      </div>

      {/* Search Bar */}
      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <Search style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
        <input
          type="text"
          placeholder="Search architectures by name, customer, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-input"
          style={{ paddingLeft: '2.5rem' }}
        />
      </div>

      {/* Architecture Cards */}
      {filteredArchitectures.length === 0 ? (
        <div className="text-center py-12">
          {architectures.length === 0 ? (
            <div>
              <div className="text-gray-400 mb-4">
                <Plus size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No architectures found</h3>
              <p className="text-gray-600 mb-4">Create your first reference architecture to get started</p>
              <button
                onClick={onNew}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Create Architecture
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No matching architectures</h3>
              <p className="text-gray-600">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArchitectures.map((architecture) => {
            const stats = getArchitectureStats(architecture);
            return (
              <div
                key={architecture.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                {/* Architecture Header */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {architecture.name || 'Untitled Architecture'}
                  </h3>
                  {architecture.customer && (
                    <p className="text-sm text-blue-600 font-medium">{architecture.customer}</p>
                  )}
                </div>

                {/* Description */}
                {architecture.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {architecture.description}
                  </p>
                )}

                {/* Stats */}
                <div className="flex gap-4 mb-4 text-sm text-gray-500">
                  <span>{stats.systemCount} systems</span>
                  <span>{stats.connectionCount} connections</span>
                </div>

                {/* Metadata */}
                <div className="text-xs text-gray-400 mb-4">
                  {architecture.author && <p>By {architecture.author}</p>}
                  <p>Updated {formatDate(architecture.updated)}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(architecture)}
                    className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded text-sm flex items-center justify-center gap-1 transition-colors"
                  >
                    <Edit2 size={14} />
                    Edit
                  </button>
                  <button
                    onClick={() => onDuplicate(architecture)}
                    className="bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded text-sm flex items-center justify-center gap-1 transition-colors"
                  >
                    <Copy size={14} />
                    Copy
                  </button>
                  <button
                    onClick={() => onDelete(architecture.id)}
                    className="bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded text-sm flex items-center justify-center gap-1 transition-colors"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ListView;
