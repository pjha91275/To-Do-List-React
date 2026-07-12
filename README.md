# iTask - Manage Your Todos in One Place

iTask is a sleek, modern, and responsive Task Management (To-Do List) web application built using **React 19**, **Vite (Rolldown)**, and **Tailwind CSS v4**. It allows users to create, edit, delete, and track tasks efficiently with persistent storage capability.

## 🚀 Features

- **Add New Tasks**: Input tasks quickly. The save button is smartly disabled for tasks with fewer than 4 characters to prevent empty or vague items.
- **Edit Tasks**: Seamlessly edit existing task descriptions. Clicking the edit icon loads the task back into the input field for easy correction.
- **Delete Tasks**: Remove tasks permanently with a single click.
- **Toggle Completion**: Mark tasks as completed using checkboxes, which visually strikes through the task text.
- **Show/Hide Completed**: A filter toggle (`Show Finished`) to show or hide completed tasks from the active view.
- **Persistent Storage**: All todos are persisted in the browser's `localStorage`, ensuring tasks are not lost on page reload.
- **Modern UI/UX**: Responsive styling with Tailwind CSS v4, smooth hover effects, custom icon buttons, and a clean card layout.

---

## 🛠️ Tech Stack & Libraries

- **Frontend Framework**: [React 19](https://react.dev/) (Hooks: `useState`, `useEffect`)
- **Build Tool**: [Vite](https://vite.dev/) (powered by [Rolldown-Vite](https://github.com/rolldown/rolldown))
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using `@tailwindcss/vite` plugin)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (using FontAwesome & AntDesign Icons)
- **Unique IDs**: [UUID (v4)](https://www.npmjs.com/package/uuid) for secure key generation

---

## 📂 Project Structure

```text
iTask/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images and svg resources
│   ├── components/
│   │   └── Navbar.jsx      # Navigation header component
│   ├── App.jsx             # Main App component containing states and CRUD operations
│   ├── App.css             # Main styling rules
│   ├── index.css           # Global CSS imports and Tailwind directives
│   └── main.jsx            # React application entry point (Strict Mode)
├── eslint.config.js        # ESLint configuration
├── vite.config.js          # Vite config using React & Tailwind v4 plugins
├── package.json            # Scripts and dependency declarations
└── README.md               # Documentation (This file)
```

---

## 💻 Getting Started

Follow these steps to run the project locally on your machine:

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pjha91275/iTask.git
   cd iTask
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 👤 Author

**Prince Jha**
- GitHub: [@pjha91275](https://github.com/pjha91275)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
