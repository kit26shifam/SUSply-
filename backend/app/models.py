from datetime import datetime, timezone
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import relationship

from .database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    college = Column(String(255), nullable=False, default="Main Campus")
    major = Column(String(255), nullable=False, default="Undeclared")
    graduation_year = Column(String(20), nullable=False, default="2027")
    role = Column(String(20), nullable=False, default="student")  # student | admin
    verified = Column(Boolean, nullable=False, default=True)
    avatar = Column(Text, nullable=False, default="")
    student_id = Column(String(64), nullable=False, default="")
    items_listed_count = Column(Integer, nullable=False, default=0)
    exchanges_completed = Column(Integer, nullable=False, default=0)
    money_saved = Column(Float, nullable=False, default=0.0)
    eco_points = Column(Integer, nullable=False, default=0)
    trust_score = Column(Float, nullable=False, default=5.0)
    joined_date = Column(String(32), nullable=False, default="Nov 2026")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    items = relationship("Item", back_populates="owner", cascade="all, delete-orphan")


class Item(Base):
    __tablename__ = "items"

    id = Column(String(64), primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=False)
    condition = Column(String(32), nullable=False)  # New | Like New | Good | Fair
    listing_type = Column(String(20), nullable=False)  # Donate | Exchange | Resale
    price = Column(Float, nullable=True, default=0.0)
    desired_exchange_for = Column(Text, nullable=True)
    images_json = Column(Text, nullable=False, default="[]")
    owner_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    pickup_location = Column(String(255), nullable=False)
    status = Column(String(32), nullable=False, default="AVAILABLE", index=True)
    saved_count = Column(Integer, nullable=False, default=0)
    co2_saved_kg = Column(Float, nullable=False, default=5.0)
    waste_diverted_kg = Column(Float, nullable=False, default=0.5)
    money_saved_estimate = Column(Float, nullable=False, default=30.0)
    is_reported = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    owner = relationship("User", back_populates="items")
    requests = relationship("ExchangeRequest", back_populates="item", cascade="all, delete-orphan")


class ExchangeRequest(Base):
    __tablename__ = "exchange_requests"

    id = Column(String(64), primary_key=True, index=True)
    item_id = Column(String(64), ForeignKey("items.id", ondelete="CASCADE"), nullable=False, index=True)
    requester_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    owner_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    status = Column(String(32), nullable=False, default="REQUESTED")  # REQUESTED | ACCEPTED | REJECTED | HANDED OVER | CANCELLED
    message = Column(Text, nullable=False)
    preferred_pickup_slot = Column(String(255), nullable=False)
    pickup_location = Column(String(255), nullable=False)
    handover_pin = Column(String(4), nullable=False)
    requested_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    item = relationship("Item", back_populates="requests")


class SavedItem(Base):
    __tablename__ = "saved_items"

    user_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    item_id = Column(String(64), ForeignKey("items.id", ondelete="CASCADE"), primary_key=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String(50), nullable=False)
    is_read = Column(Boolean, nullable=False, default=False)
    related_request_id = Column(String(64), nullable=True)
    related_item_id = Column(String(64), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class ReportedListing(Base):
    __tablename__ = "reported_listings"

    id = Column(String(64), primary_key=True, index=True)
    item_id = Column(String(64), ForeignKey("items.id", ondelete="CASCADE"), nullable=False)
    item_title = Column(String(255), nullable=False)
    reporter_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    reporter_name = Column(String(255), nullable=False)
    reason = Column(String(100), nullable=False)
    details = Column(Text, nullable=False)
    status = Column(String(20), nullable=False, default="PENDING")  # PENDING | DISMISSED | REMOVED
    reported_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class SustainabilityMetric(Base):
    __tablename__ = "sustainability_metrics"

    id = Column(Integer, primary_key=True, default=1)
    total_items_reused = Column(Integer, nullable=False, default=842)
    co2_saved_kg = Column(Float, nullable=False, default=3840.0)
    waste_diverted_kg = Column(Float, nullable=False, default=1210.0)
    total_money_saved_usd = Column(Float, nullable=False, default=41920.0)
    active_students = Column(Integer, nullable=False, default=1680)
    sdg12_pledges_count = Column(Integer, nullable=False, default=924)
    is_sample_data = Column(Boolean, nullable=False, default=True)
