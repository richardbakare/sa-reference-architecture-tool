# SA Reference Architecture Tool

A lightweight web-based tool for managing reference architecture diagrams that generates Mermaid code for import into Whimsical. This tool provides a form-based interface for creating, editing, and managing architecture diagrams with focus on data management and code generation.

## Features

### Core Functionality
- ✅ **Architecture Management**: Create, edit, duplicate, and delete reference architectures
- ✅ **System Definition**: Add internal and external systems with visual distinction
- ✅ **API Connection Mapping**: Define connections between systems with API endpoints, request/response payloads
- ✅ **Visual Preview**: Real-time canvas rendering of architecture diagrams
- ✅ **Mermaid Code Generation**: Auto-generated Mermaid syntax for Whimsical import
- ✅ **Search & Filter**: Find architectures by name, customer, or description
- ✅ **Persistent Storage**: Browser-based storage with data persistence across sessions

### User Interface
- Clean, modern interface with intuitive form-based design
- Two-column layout: Forms on left, preview/export on right
- Real-time updates of visual preview and Mermaid code
- Responsive design optimized for desktop use
- Error handling with user-friendly validation messages

## Technology Stack

- **Frontend Framework**: React 18+ with Vite
- **Styling**: Custom CSS (Tailwind CSS ready for future enhancement)
- **Icons**: Lucide React
- **Storage**: Browser's Persistent Storage API with localStorage fallback
- **Deployment**: Replit-ready configuration

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sa-reference-architecture-tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Replit Deployment

This project is pre-configured for Replit deployment:

1. **Import to Replit**: Upload the project files to a new Replit
2. **Run**: The `.replit` configuration will automatically start the development server
3. **Deploy**: Use Replit's deployment feature for production hosting

The project includes:
- `.replit` configuration file
- `replit.nix` for Node.js environment
- Optimized Vite configuration for Replit hosting

## Usage Guide

### Creating a New Architecture

1. Click **"New Architecture"** from the main dashboard
2. Fill in the architecture details:
   - **Name** (required): Descriptive name for the architecture
   - **Customer**: Client or organization name
   - **Author**: Your name or team
   - **Description**: Detailed description of the architecture

3. Add systems:
   - Enter system name
   - Select type: **Internal** (blue boxes) or **External** (yellow boxes)
   - Click **"Add"** to include in diagram

4. Create connections (requires 2+ systems):
   - Select **From System** and **To System**
   - Enter **API endpoint** (e.g., "POST /api/orders")
   - Optionally add **Request** and **Response** payloads
   - Click **"Add Connection"**

5. Review the visual preview and generated Mermaid code
6. Click **"Save"** to store the architecture

### Managing Architectures

- **Search**: Use the search bar to filter by name, customer, or description
- **Edit**: Click the edit button to modify an existing architecture
- **Duplicate**: Create a copy with "(Copy)" appended to the name
- **Delete**: Remove an architecture (with confirmation prompt)

### Exporting Mermaid Code

1. Open any architecture in edit mode
2. View the auto-generated Mermaid code in the right panel
3. Click **"Copy to Clipboard"** to copy the code
4. Import the code into Whimsical or other Mermaid-compatible tools

## Mermaid Code Format

The tool generates clean Mermaid flowchart syntax:

```mermaid
graph LR
    sys1[Internal System]
    sys2(External System)
    
    sys1 -->|POST /api/orders<br/>Req: {orderId}<br/>Res: {status}| sys2
```

**Format Rules:**
- `graph LR` (left-to-right orientation)
- Internal systems: `[System Name]` (square brackets)
- External systems: `(System Name)` (parentheses)
- Connections: `-->` for forward, `<-->` for bidirectional
- Labels include API endpoint and request/response payloads

## Data Model

Each architecture contains:

```javascript
{
  id: "arch_1234567890",
  name: "Architecture Name",
  customer: "Customer Name",
  description: "Description text",
  author: "Author Name",
  created: "2025-11-25T18:00:00.000Z",
  updated: "2025-11-25T18:00:00.000Z",
  systems: [
    {
      id: "sys_unique_id",
      name: "System Name",
      type: "internal" // or "external"
    }
  ],
  connections: [
    {
      id: "conn_unique_id",
      from: "system_id_1",
      to: "system_id_2",
      api: "POST /api/endpoint",
      request: "{payload}",
      response: "{response}",
      direction: "forward" // or "bidirectional"
    }
  ]
}
```

## File Structure

```
sa-reference-architecture-tool/
├── .replit                    # Replit configuration
├── replit.nix                 # Nix environment config
├── package.json               # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── index.html                # Main HTML template
├── src/
│   ├── main.jsx              # React app entry point
│   ├── App.jsx               # Main application component
│   ├── App.css               # Custom styles
│   ├── index.css             # Global styles
│   ├── components/
│   │   ├── ListView.jsx      # Architecture list view
│   │   └── EditView.jsx      # Create/edit architecture view
│   └── utils/
│       ├── storage.js        # Storage API utilities
│       ├── dataModel.js      # Data model and validation
│       ├── mermaidGenerator.js # Mermaid code generation
│       └── canvasRenderer.js # Canvas drawing utilities
└── README.md                 # This file
```

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Browser Compatibility

- **Modern browsers** with ES6+ support
- **Persistent Storage API** with localStorage fallback
- **Canvas API** for visual previews
- **Clipboard API** for copy functionality

## Future Enhancements

Potential improvements for future versions:

- **Tailwind CSS Integration**: Enhanced styling system
- **Export Formats**: PDF, PNG, SVG export options
- **Template System**: Pre-built architecture templates
- **Collaboration**: Multi-user editing capabilities
- **Version Control**: Architecture version history
- **Import/Export**: JSON import/export functionality
- **Advanced Layouts**: Multiple diagram layout algorithms
- **Custom Themes**: Customizable color schemes and styling

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions, issues, or feature requests, please open an issue on the GitHub repository.

---

**Built with ❤️ for Solution Architects**