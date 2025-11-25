import { useState, useEffect } from 'react';
import ListView from './components/ListView';
import EditView from './components/EditView';
import { storage } from './utils/storage';

function App() {
  const [currentView, setCurrentView] = useState('list'); // 'list' or 'edit'
  const [architectures, setArchitectures] = useState([]);
  const [currentArchitecture, setCurrentArchitecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load architectures on mount
  useEffect(() => {
    loadArchitectures();
  }, []);

  const loadArchitectures = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await storage.listArchitectures();
      if (result.success) {
        setArchitectures(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load architectures');
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNewArchitecture = () => {
    setCurrentArchitecture(null);
    setCurrentView('edit');
  };

  const handleEditArchitecture = (architecture) => {
    setCurrentArchitecture(architecture);
    setCurrentView('edit');
  };

  const handleDuplicateArchitecture = async (architecture) => {
    try {
      const { duplicateArchitecture } = await import('./utils/dataModel');
      const duplicate = duplicateArchitecture(architecture);
      setCurrentArchitecture(duplicate);
      setCurrentView('edit');
    } catch (err) {
      setError('Failed to duplicate architecture');
      console.error('Duplicate error:', err);
    }
  };

  const handleDeleteArchitecture = async (architectureId) => {
    if (!confirm('Are you sure you want to delete this architecture?')) {
      return;
    }

    try {
      const result = await storage.deleteArchitecture(architectureId);
      if (result.success) {
        await loadArchitectures(); // Refresh the list
        alert('Architecture deleted successfully!');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to delete architecture');
      console.error('Delete error:', err);
    }
  };

  const handleSaveArchitecture = async (architecture) => {
    try {
      const result = await storage.saveArchitecture(architecture);
      if (result.success) {
        await loadArchitectures(); // Refresh the list
        setCurrentView('list');
        alert('Architecture saved successfully!');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to save architecture');
      console.error('Save error:', err);
    }
  };

  const handleCancel = () => {
    setCurrentView('list');
    setCurrentArchitecture(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading architectures...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mx-4 mt-4">
          <strong>Error:</strong> {error}
          <button 
            onClick={() => setError(null)}
            className="ml-4 text-red-500 hover:text-red-700"
          >
            ×
          </button>
        </div>
      )}

      {currentView === 'list' ? (
        <ListView
          architectures={architectures}
          onNew={handleNewArchitecture}
          onEdit={handleEditArchitecture}
          onDuplicate={handleDuplicateArchitecture}
          onDelete={handleDeleteArchitecture}
        />
      ) : (
        <EditView
          architecture={currentArchitecture}
          onSave={handleSaveArchitecture}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;