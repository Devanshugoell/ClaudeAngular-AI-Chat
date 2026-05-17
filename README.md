# ClaudeAngular AI Chat

An interactive Angular-based chat application powered by Claude AI. This project demonstrates modern Angular development practices with a responsive UI for real-time conversations and artifact visualization.

---

## 🎯 Features

- **AI-Powered Conversations** - Real-time chat interface with Claude AI integration
- **Message Management** - Send and receive messages with a clean, intuitive interface
- **Artifact Canvas** - Visualize and interact with code artifacts and rendered content
- **Sidebar Navigation** - Easy access to chat history and navigation controls
- **Error Handling** - Robust error handling with user-friendly error states
- **Responsive Design** - Mobile-friendly interface that works across devices
- **Modern Angular Stack** - Built with Angular 21+ and TypeScript

---

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI v21.2.11 or later

---

## ⚙️ Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Devanshugoell/ClaudeAngular-AI-Chat.git
   cd claude-angular
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   - Update `src/environments/environment.ts` with your Claude API configuration

4. **Start the development server:**
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:4200/`

---

## 🚀 Development

### Development Server

```bash
npm start
```
The app automatically reloads when you modify source files.

### Generate Components

```bash
ng generate component component-name
```

For more schematics:
```bash
ng generate --help
```

### Build for Production

```bash
ng build
```
Build artifacts are stored in the `dist/` directory with production optimizations.

### Running Tests

```bash
npm test
```
Tests run with [Vitest](https://vitest.dev/) test runner.

### End-to-End Testing

```bash
ng e2e
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── artifact-canvas/      # Renders and displays code artifacts
│   │   ├── chat-container/       # Main chat interface
│   │   ├── message/              # Individual message component
│   │   ├── sidebar/              # Navigation sidebar
│   │   └── welcome-screen/       # Initial welcome view
│   ├── models/
│   │   └── chat.models.ts        # TypeScript interfaces and types
│   ├── services/
│   │   ├── chat.service.ts       # Chat API communication
│   │   ├── error-state.service.ts # Error state management
│   │   └── app-error-handler.service.ts # Global error handling
│   └── app.ts                    # Root component
├── environments/
│   ├── environment.ts            # Development configuration
│   └── environment.prod.ts       # Production configuration
├── styles.css                    # Global styles
└── main.ts                       # Application entry point
```

---

## 🔧 Technologies Used

- **Angular 21** - Frontend framework
- **TypeScript** - Language
- **Vitest** - Unit testing framework
- **RxJS** - Reactive programming
- **CSS3** - Styling

---

## 📝 Configuration Files

- `angular.json` - Angular CLI configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint rules and linting configuration
- `package.json` - Project dependencies and scripts

---

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular CLI Reference](https://angular.dev/tools/cli)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vitest Documentation](https://vitest.dev/)

---

## 📄 License

This project is open source and available under the MIT License.

---
