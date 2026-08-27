"""Request/response models for the contact endpoint."""

from __future__ import annotations

from typing import Annotated

from pydantic import BaseModel, Field, StringConstraints


class ContactMessage(BaseModel):
    """Inbound payload from the site's contact form."""

    name: str | None = Field(default=None, max_length=200)
    email: str | None = Field(default=None, max_length=320)
    message: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=5000)
    ]


class ContactAck(BaseModel):
    """Acknowledgement returned once a message is recorded."""

    ok: bool = True
    received: bool = True
