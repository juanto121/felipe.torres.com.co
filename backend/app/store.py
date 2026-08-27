"""In-memory message store.

This is the single seam to replace with real persistence (DB, queue, email)
later. Nothing else in the app knows how messages are stored.
"""

from __future__ import annotations

from app.models import ContactMessage

_messages: list[ContactMessage] = []


def append(message: ContactMessage) -> None:
    _messages.append(message)


def all_messages() -> list[ContactMessage]:
    return list(_messages)


def clear() -> None:
    _messages.clear()
