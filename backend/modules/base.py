from abc import ABC, abstractmethod
from typing import Dict, Any, List

class BaseIntelligenceEngine(ABC):
    """
    Base class for all intelligence modules in OmniAgent OS.
    Satvendra and Kalyan Reddy should inherit from this class.
    """

    @property
    @abstractmethod
    def module_name(self) -> str:
        """Name of the module (e.g., 'Coding Intelligence')."""
        pass

    @property
    @abstractmethod
    def description(self) -> str:
        """Brief description of what the module does."""
        pass

    @abstractmethod
    def process(self, task_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Main processing logic for the engine.
        Returns a structured dictionary with analysis results.
        """
        pass

    @abstractmethod
    def get_capabilities(self) -> List[str]:
        """List of tasks this module can handle."""
        pass

    def log_activity(self, message: str):
        """Standard logging interface for the AI Kernel to track."""
        print(f"[{self.module_name}] {message}")
