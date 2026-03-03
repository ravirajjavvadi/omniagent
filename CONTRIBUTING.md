# OmniAgent OS - Team Collaboration Guide

This document outlines how the team will work together to build OmniAgent OS in 30 days.

## Git Workflow: Parallel Development

To avoid blocking each other, follow this branch strategy:

1.  **Direct Work Isolation**:
    -   **Ravi (Kernel)**: Work in `backend/kernel/` and `backend/api/`. Branch: `feature/kernel-core`.
    -   **Hrushikesh (UI)**: Work in `frontend/`. Branch: `feature/ui-dashboard`.
    -   **Satvendra (Coding/Cyber)**: Work in `backend/modules/coding/` and `backend/modules/cyber/`. Branch: `feature/intelligence-engines`.
    -   **Kalyan Reddy (Career/Business)**: Work in `backend/modules/resume/` and `backend/modules/business/`. Branch: `feature/career-business-engines`.

2.  **Pull Requests**: Merge into `main` only after local testing. Use the `dev` branch as a staging area if needed.

## Directory Ownership

| Path | Owner | Responsibility |
| :--- | :--- | :--- |
| `backend/kernel/` | Ravi | Intent detection, module routing, context tracking. |
| `backend/modules/` | All | Base interfaces (collaborative) and specific engine logic. |
| `frontend/` | Hrushikesh | React app, Tailwind styling, API consumption. |
| `data/` | Ravi | SQLite database and ML model persistence. |

## How to add a new Engine (Satvendra & Kalyan)

1.  Create a new file in `backend/modules/<engine_name>/engine.py`.
2.  Import `BaseIntelligenceEngine` from `backend.modules.base`.
3.  Inherit from it and implement the `process()` and `get_capabilities()` methods.
4.  Ravi's Kernel will automatically discover your engine if you register it in the module registry.

## Communication Channels

-   **Daily Sync**: Update the `task.md` in the `brain/` directory (simulated).
-   **API Changes**: If Ravi changes the `BaseIntelligenceEngine`, he must notify Satvendra and Kalyan immediately.
