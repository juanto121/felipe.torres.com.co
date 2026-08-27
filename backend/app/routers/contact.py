"""Contact-message intake."""

from __future__ import annotations

import logging

from fastapi import APIRouter, status

from app import store
from app.models import ContactAck, ContactMessage

logger = logging.getLogger("app.contact")

router = APIRouter(prefix="/api", tags=["contact"])


@router.post("/contact", status_code=status.HTTP_201_CREATED)
def submit_contact(message: ContactMessage) -> ContactAck:
    store.append(message)
    logger.info(
        "contact message received (name=%r, email=%r, chars=%d)",
        message.name,
        message.email,
        len(message.message),
    )
    return ContactAck()
