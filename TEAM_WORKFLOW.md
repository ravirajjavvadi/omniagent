# OmniAgent OS - 4-Member Parallel Workflow Guide

Don't worry about the complexity! We've designed the system like a "Plug-and-Play" architecture. This means the **Kernel** (Brain), the **UI** (Face), and the **Engines** (Skills) are separate.

## 1. The Architecture (Visualizing the Separation)

```mermaid
graph TD
    subgraph Frontend ["Hrushikesh (UI)"]
        UI[React Dashboard]
    end

    subgraph BackendCore ["Ravi Raj (Kernel)"]
        Kernel[FastAPI Kernel]
        Router[Task Router / ML Intent]
    end

    subgraph IntelligenceModules ["Satvendra & Kalyan Reddy (Engines)"]
        BaseEngine[Base Class - Interface]
        Coding[Coding Engine]
        Cyber[Cyber Engine]
        Resume[Resume Engine]
        Business[Business Engine]
    end

    UI <-->|JSON API| Kernel
    Kernel <--> Router
    Router <--> Coding
    Router <--> Cyber
    Router <--> Resume
    Router <--> Business
    
    Coding -.->|Inherits| BaseEngine
    Cyber -.->|Inherits| BaseEngine
    Resume -.->|Inherits| BaseEngine
    Business -.->|Inherits| BaseEngine
```

## 2. Who Does What Right Now? (Day 1 Parallel Tasks)

Because the **Base Class** is already created, everyone can start writing code immediately without waiting for Ravi to finish the "Brain".

### 🟢 Ravi Raj (The Brain)
- **Goal**: Make the "Router" smart.
- **Task**: Open `backend/app.py` and start implementing the TF-IDF logic to decide which module should handle a user's query.
- **Parallel Bonus**: You don't need the real engines yet; just use mock responses to test your routing logic.

### 🔵 Hrushikesh (The Face)
- **Goal**: Make the "OS" look premium.
- **Task**: Open the `frontend/` folder. Start styling the sidebar and the "Reasoning Panel" in `App.jsx`.
- **Parallel Bonus**: You don't need the real backend yet. You can "fake" the data in your React state to see how it looks.

### 🟡 Satvendra (The Technician)
- **Goal**: Build the Coding & Security logic.
- **Task**: Open `backend/modules/coding/engine.py`. Start writing the Python code that uses the `ast` module to count code complexity.
- **Parallel Bonus**: You don't need the Kernel or the UI. You can run your `engine.py` file standalone to test your logic.

### 🟠 Kalyan Reddy (The Consultant)
- **Goal**: Build Career & Business logic.
- **Task**: Open `backend/modules/resume/engine.py`. Write the logic that calculates an "ATS Score" based on keyword matches.
- **Parallel Bonus**: Just like Satvendra, you are working in your own "siloed" folder. Your code won't break anyone else's.

## 3. How do we stay in sync?

- **The Interface**: As long as everyone follows the `BaseIntelligenceEngine` class I created in `backend/modules/base.py`, everything will "just work" when merged.
- **The Folders**: Stay in your assigned folders!
- **The API**: Hrushikesh (UI) and Ravi (Kernel) only need to agree on one thing: **the JSON format**. (Already defined in `backend/app.py`).

> [!TIP]
> **Why this works**: Think of it like a car. Hrushikesh is building the steering wheel, Ravi is building the gears, and Satvendra/Kalyan are building different types of engines. As long as the "engine mount" (the Base Class) is the same, any engine can be swapped in anytime!
