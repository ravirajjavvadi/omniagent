# OmniAgent OS 🧠
### A Modular Offline AI Operating Platform

OmniAgent OS is a central intelligence system that routes user tasks to specialized domain engines. It operates completely offline, prioritizing privacy and efficiency.

## 🚀 Key Features
- **AI Kernel**: Core brain with TF-IDF intent detection.
- **Modular Architecture**: Specialized engines for Coding, Cyber, Resume, and Business.
- **OS-Style Dashboard**: Clean, responsive React + Tailwind interface.
- **Privacy First**: No external APIs, all models run locally.

## 🛠️ Tech Stack
- **Backend**: Python (FastAPI)
- **Frontend**: React + Tailwind CSS
- **ML**: Scikit-learn (Offline)
- **Database**: SQLite (Local)

## 📋 Parallel Workflow (Week 1)
| Member | Responsibility | Main File |
| :--- | :--- | :--- |
| **Ravi Raj** | AI Kernel Architect | `backend/app.py` |
| **Hrushikesh** | UI Engineer | `frontend/` |
| **Satvendra** | Coding & Cyber Engineer | `backend/modules/coding/` |
| **Kalyan Reddy** | Career & Business Engineer | `backend/modules/resume/` |

## 🏗️ Getting Started
1. **Prerequisites**: Python 3.9+, Node.js 16+.
2. **Backend Setup**:
   ```bash
   cd backend
   pip install fastapi uvicorn scikit-learn pydantic
   python app.py
   ```
3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 📜 Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md) for the team's Git workflow and parallel development rules.
