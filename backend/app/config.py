"""Runtime configuration, read from environment variables."""

from __future__ import annotations

import os
from dataclasses import dataclass

DEFAULT_FRONTEND_ORIGIN = "http://localhost:5173"


@dataclass(frozen=True)
class Settings:
    """Application settings resolved once at startup."""

    frontend_origin: str = DEFAULT_FRONTEND_ORIGIN

    @property
    def allowed_origins(self) -> list[str]:
        """Comma-separated origins are supported for multi-env setups."""
        return [o.strip() for o in self.frontend_origin.split(",") if o.strip()]


def get_settings() -> Settings:
    return Settings(
        frontend_origin=os.getenv("FRONTEND_ORIGIN", DEFAULT_FRONTEND_ORIGIN),
    )
