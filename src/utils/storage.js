// Storage utilities using browser's Persistent Storage API
// Note: For development, we'll use localStorage as a fallback since window.storage might not be available

const STORAGE_PREFIX = 'arch:';

// Check if window.storage is available, fallback to localStorage
const getStorage = () => {
  if (typeof window !== 'undefined' && window.storage) {
    return window.storage;
  }
  // Fallback to localStorage with similar API
  return {
    async set(key, value) {
      localStorage.setItem(key, value);
      return Promise.resolve();
    },
    async get(key) {
      const value = localStorage.getItem(key);
      return Promise.resolve({ value });
    },
    async list(prefix) {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          keys.push(key);
        }
      }
      return Promise.resolve(keys);
    },
    async delete(key) {
      localStorage.removeItem(key);
      return Promise.resolve();
    }
  };
};

export const storage = {
  // Store architecture
  async saveArchitecture(architecture) {
    try {
      const storageApi = getStorage();
      const key = `${STORAGE_PREFIX}${architecture.id}`;
      await storageApi.set(key, JSON.stringify(architecture));
      return { success: true };
    } catch (error) {
      console.error('Failed to save architecture:', error);
      return { success: false, error: error.message };
    }
  },

  // Retrieve architecture by ID
  async getArchitecture(id) {
    try {
      const storageApi = getStorage();
      const key = `${STORAGE_PREFIX}${id}`;
      const result = await storageApi.get(key);
      if (result.value) {
        return { success: true, data: JSON.parse(result.value) };
      }
      return { success: false, error: 'Architecture not found' };
    } catch (error) {
      console.error('Failed to get architecture:', error);
      return { success: false, error: error.message };
    }
  },

  // List all architectures
  async listArchitectures() {
    try {
      const storageApi = getStorage();
      const keys = await storageApi.list(STORAGE_PREFIX);
      const architectures = [];
      
      for (const key of keys) {
        const result = await storageApi.get(key);
        if (result.value) {
          try {
            architectures.push(JSON.parse(result.value));
          } catch (parseError) {
            console.warn('Failed to parse architecture:', key, parseError);
          }
        }
      }
      
      // Sort by updated date (newest first)
      architectures.sort((a, b) => new Date(b.updated) - new Date(a.updated));
      
      return { success: true, data: architectures };
    } catch (error) {
      console.error('Failed to list architectures:', error);
      return { success: false, error: error.message };
    }
  },

  // Delete architecture
  async deleteArchitecture(id) {
    try {
      const storageApi = getStorage();
      const key = `${STORAGE_PREFIX}${id}`;
      await storageApi.delete(key);
      return { success: true };
    } catch (error) {
      console.error('Failed to delete architecture:', error);
      return { success: false, error: error.message };
    }
  }
};
