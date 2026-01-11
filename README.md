# Custom Cross-Platform Browser

A feature-rich, futuristic browser built with Electron and React, inspired by Grok.ai's design aesthetic.

## Features

### Theme & Design
- **Dark Futuristic Theme**: Grok.ai-inspired color scheme with dark backgrounds and cyan accents
- **Customizable Background Animations**: Starfield and Grid animations
- **Dynamic Accent Colors**: Fully customizable accent color system

### Settings System
- **Instant Application**: Changes apply immediately without save buttons
- **Revert Confirmation**: Prompts to revert changes after 2 seconds
- **Hidden Settings Panel**: Accessible via gear icon (bottom-right) or `Ctrl+,`
- **Settings Categories**:
  - Theme (accent colors, dark mode, animations)
  - Layout (search bar position, widget visibility)
  - Widgets (weather, news, bookmarks configuration)
  - Profiles (create, switch, delete profiles)

### Profile System
- **Multiple Profiles**: Save different configurations
- **Default Profile**: Polished setup out of the box
- **Easy Switching**: Switch between profiles instantly
- **Profile Isolation**: Each profile maintains its own settings

### Browser Features
- **Tab System**: Multiple tabs with creation, closing, and switching
- **Navigation**: Back, forward, reload buttons
- **Address Bar**: Search or enter URLs with customizable search engine
- **Bookmarks**: Add, remove, and manage bookmarks with persistence
- **History**: Track browsing history with viewer and clear option
- **Ad-Blocking**: Built-in ad blocking using Electron session filters
- **Incognito Mode**: Private browsing with separate session
- **Distraction-Free Mode**: Hide UI elements for focused browsing

### Ollama AI Integration
- **Contextual Assistant**: Real-time AI assistance based on current page
- **Activity Tracking**: Learns from browsing history and preferences
- **Floating Chat**: Accessible via floating button or `Ctrl+Shift+O`
- **Quick Actions**: Explain page, summarize, code help
- **Context Injection**: Automatically includes page context in queries

### Advanced Features
- **Keyboard Shortcuts**: Comprehensive keyboard shortcut support
- **Command Palette**: `Ctrl+K` or `Cmd+K` to open command palette
- **Extensions Support**: Basic extension system (framework ready)
- **Cross-Platform**: Works on Windows, macOS, and Linux

## Prerequisites

- Node.js 18+ and npm
- Ollama (optional, for AI features) - [Install Ollama](https://ollama.ai)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Browser
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

## Building

### Package the application:
```bash
npm run package
```

### Create distributables:
```bash
npm run make
```

This will create platform-specific installers in the `out/` directory.

## Keyboard Shortcuts

- `Ctrl+T` / `Cmd+T`: New tab
- `Ctrl+W` / `Cmd+W`: Close tab
- `Ctrl+Tab`: Switch tabs
- `Ctrl+R` / `Cmd+R`: Reload page
- `Ctrl+L` / `Cmd+L`: Focus address bar
- `Ctrl+,` / `Cmd+,`: Open settings
- `Ctrl+K` / `Cmd+K`: Open command palette
- `Ctrl+Shift+O`: Open Ollama assistant
- `Alt+Left`: Go back
- `Alt+Right`: Go forward
- `Escape`: Close modals/panels

## Configuration

### Ollama Setup

1. Install Ollama from [ollama.ai](https://ollama.ai)
2. Start Ollama service (usually runs automatically)
3. Pull a model (e.g., `ollama pull llama3.2`)
4. Configure Ollama endpoint in settings (default: `http://localhost:11434`)

### Search Engines

Default search engines:
- Google
- DuckDuckGo
- Bing

Custom search engines can be added in settings.

## Project Structure

```
Browser/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.ts        # Entry point
│   │   ├── browser.ts     # Tab management
│   │   ├── adblocker.ts   # Ad blocking
│   │   ├── ollama.ts      # Ollama integration
│   │   └── ...
│   ├── renderer/          # React frontend
│   │   ├── components/    # UI components
│   │   ├── store/         # Zustand stores
│   │   └── ...
│   ├── api/               # API layer
│   └── shared/            # Shared types & constants
├── public/                # Static assets
└── package.json
```

## Technology Stack

- **Electron**: Cross-platform desktop framework
- **React + TypeScript**: UI framework with type safety
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **Electron Store**: Persistent storage
- **Ollama**: AI integration

## Development

### Running in Development

```bash
npm start
```

This will:
1. Start the Vite dev server for the renderer
2. Launch Electron with hot reload
3. Open DevTools automatically

### Project Scripts

- `npm start`: Start development server
- `npm run package`: Package the app
- `npm run make`: Create distributables

## Features in Detail

### Settings System

Settings apply instantly. After making changes, a confirmation prompt appears after 2 seconds asking if you want to revert.

### Profile Management

Create multiple profiles for different use cases:
- Work profile with specific widgets and layout
- Personal profile with different theme
- Development profile with coding-focused settings

### Ollama Integration

The browser tracks your activity and provides contextual assistance:
- Analyzes current page content
- Learns from your browsing patterns
- Provides coding help on development sites
- Explains technical documentation

## Troubleshooting

### Ollama Not Connecting

1. Ensure Ollama is running: `ollama serve`
2. Check the endpoint in settings (default: `http://localhost:11434`)
3. Verify a model is installed: `ollama list`

### WebView Not Loading

- Ensure `webviewTag: true` is set in webPreferences (already configured)
- Check browser console for errors
- Verify the URL is valid

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
