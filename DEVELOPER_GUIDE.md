# 🚀 Master Developer Guide & Reference

> **Welcome to your Antigravity workspace!** This document is your complete, highly organized reference for Git, GitHub, Antigravity IDE, MCP servers, and modern web development workflows.

---

## 📌 Table of Contents
1. [Git & GitHub Quick Reference](#1-git--github-quick-reference)
2. [Antigravity IDE Feature Matrix](#2-antigravity-ide-feature-matrix)
3. [Configured MCP Tools & Servers](#3-configured-mcp-tools--servers)
4. [Web Development & Design Standards](#4-web-development--design-standards)
5. [Quick Action Recipes](#5-quick-action-recipes)

---

## 1. 🐙 Git & GitHub Quick Reference

### Core Concepts
* **Git**: Local time-machine tracking changes on your computer.
* **GitHub**: Cloud backup and team collaboration platform.
* **Commit**: A saved snapshot checkpoint.
* **Push / Pull**: Uploading to / Downloading from GitHub.

### Daily Command Cheatsheet
```bash
# 1. Initialize Git in a new project
git init

# 2. Check current status of changed files
git status

# 3. Stage all modified/new files
git add .

# 4. Create a save point (Commit)
git commit -m "Feature: Added new navbar component"

# 5. Link local folder to GitHub repository
git remote add origin https://github.com/USERNAME/REPOSITORY-NAME.git

# 6. Push changes up to GitHub
git push -u origin main

# 7. Pull latest changes from GitHub
git pull origin main
```

---

## 2. ⚡ Antigravity IDE Feature Matrix

Antigravity IDE provides 6 core AI modalities to accelerate your coding:

| Feature | Shortcut / Trigger | Description & Best Use Case |
| :--- | :--- | :--- |
| **Sidebar Agent** | Chat Panel | Full pair programmer for building features, debugging, and project planning. |
| **Inline Edit** | `Ctrl + I` (or `Cmd + I`) | Highlight code in a file to refactor, explain, or edit directly in-place. |
| **Smart Autocomplete** | `Tab` | Accept grey ghost-text suggestions as you type code. |
| **Context Mentions** | `@` in Chat | Attach files (`@index.html`), terminals, past chats, or MCP tools to your message. |
| **Slash Commands** | `/` in Chat | Run `/goal` for complex tasks, `/grill-me` for interview planning, `/learn` for preferences. |
| **Code Lenses** | Above Functions | Action buttons (`Refactor`, `Explain`, `Test`) directly above code symbols. |

### Autonomous Agent Capabilities
* 📁 **File Operations**: Creates, updates, and deletes workspace files with precise diffs.
* 💻 **Terminal Execution**: Installs packages (`npm`, `pip`), runs dev servers (`npm run dev`).
* 🌐 **Web Search & Documentation**: Fetches live docs and web technical info.
* 👁️ **Visual Browser Subagent**: Opens a browser to test web UI, click buttons, and inspect layouts.
* 🎨 **AI Asset Generator**: Generates custom images, icons, logos, and visual assets.

---

## 3. 🔌 Configured MCP Tools & Servers

Your system is configured with global Model Context Protocol (MCP) servers:

### 1. `shadcn` MCP Server (React Bits Integration)
* **Status**: Global ([`mcp_config.json`](file:///C:/Users/sumit/.gemini/config/mcp_config.json))
* **Capabilities**: Enables natural-language searching, previewing, and installing of React Bits and shadcn UI components.
* **Usage Example**:  
  *"Add the Dither background component from React Bits to my homepage and make it purple."*

### 2. `firebase-mcp-server`
* **Status**: Global ([`mcp_config.json`](file:///C:/Users/sumit/.gemini/config/mcp_config.json))
* **Capabilities**: Firebase deployment, security rules, environment management, and cloud database access.

---

## 4. 🎨 Web Development & Design Standards

When building apps in this workspace:

1. **Aesthetics First**: Use curated HSL color palettes, dark modes, smooth gradients, and glassmorphism.
2. **Typography**: Use modern Google Fonts (`Inter`, `Outfit`, `Roboto`, `Plus Jakarta Sans`).
3. **Animations**: Add subtle micro-animations for hover states, scroll triggers, and transitions.
4. **Clean Code Architecture**: Separate logic, components, and global styles for maximum maintainability.

---

## 5. 🛠️ Quick Action Recipes

### Recipe A: Start a New App
Tell the AI in chat:
> *"Create a new Vite + React web application with a sleek dark mode landing page and smooth animations."*

### Recipe B: Add a React Bits Component
Tell the AI in chat:
> *"Add a scroll-fade text component from React Bits to the hero section."*

### Recipe C: Save Progress to GitHub
Tell the AI in chat:
> *"Help me commit these changes and push to my GitHub repository."*

---
*Organized for Sumit's development workspace in Antigravity IDE.*
