import json
import random
import uuid
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .ai_utils import analyze_listing_text, parse_natural_language_search
from .auth import (
    create_access_token,
    get_current_user,
    hash_password,
    require_admin,
    verify_password,
)
from .config import settings
from .database import Base, SessionLocal, engine, get_db
from .models import (
    ExchangeRequest,
    Item,
    Notification,
    ReportedListing,
    SavedItem,
    SustainabilityMetric,
    User,
)
from .schemas import (
    AIAnalyzeRequest,
    AIAnalyzeResponse,
    AISearchRequest,
    HandoverVerify,
    ItemCreate,
    ItemOut,
    NotificationOut,
    ReportCreate,
    ReportOut,
    ReportResolve,
    RequestCreate,
    RequestOut,
    RequestStatusUpdate,
    SustainabilityMetricsOut,
    TokenResponse,
    UserLogin,
    UserOut,
    UserRegister,
)
from .seed import seed_database


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="SUSPLY API",
    description="Next-Generation Campus Reuse Ecosystem REST API (UN SDG 12)",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def serialize_user(user: User) -> UserOut:
    return UserOut(
        id=user.id,
        name=user.name,
        email=user.email,
        college=user.college,
        major=user.major,
        graduationYear=user.graduation_year,
        role=user.role,  # type: ignore[arg-type]
        verified=user.verified,
        avatar=user.avatar,
        studentId=user.student_id,
        itemsListedCount=user.items_listed_count,
        exchangesCompleted=user.exchanges_completed,
        moneySaved=user.money_saved,
        ecoPoints=user.eco_points,
        trustScore=user.trust_score,
        joinedDate=user.joined_date,
    )


def serialize_item(item: Item, db: Session) -> ItemOut:
    owner = item.owner or db.query(User).filter(User.id == item.owner_id).first()
    try:
        images = json.loads(item.images_json or "[]")
    except json.JSONDecodeError:
        images = []
    return ItemOut(
        id=item.id,
        title=item.title,
        category=item.category,
        description=item.description,
        condition=item.condition,
        listingType=item.listing_type,
        price=float(item.price or 0),
        desiredExchangeFor=item.desired_exchange_for,
        images=images,
        ownerId=item.owner_id,
        ownerName=owner.name if owner else "Campus Student",
        ownerAvatar=owner.avatar if owner else "",
        ownerCollege=owner.college if owner else "",
        ownerMajor=owner.major if owner else "",
        ownerRating=owner.trust_score if owner else 5.0,
        pickupLocation=item.pickup_location,
        status=item.status,
        createdAt=item.created_at.isoformat(),
        savedCount=item.saved_count,
        ecoSavings={
            "co2SavedKg": item.co2_saved_kg,
            "wasteDivertedKg": item.waste_diverted_kg,
            "moneySavedEstimate": item.money_saved_estimate,
        },
        isReported=item.is_reported,
    )


def serialize_request(req: ExchangeRequest, db: Session) -> RequestOut:
    item = req.item or db.query(Item).filter(Item.id == req.item_id).first()
    requester = db.query(User).filter(User.id == req.requester_id).first()
    owner = db.query(User).filter(User.id == req.owner_id).first()
    try:
        imgs = json.loads(item.images_json or "[]") if item else []
    except json.JSONDecodeError:
        imgs = []
    return RequestOut(
        id=req.id,
        itemId=req.item_id,
        itemTitle=item.title if item else "Removed Item",
        itemCategory=item.category if item else "Other Essentials",
        itemImage=imgs[0] if imgs else "",
        itemPrice=float(item.price or 0) if item else 0.0,
        listingType=item.listing_type if item else "Donate",
        requesterId=req.requester_id,
        requesterName=requester.name if requester else "Student",
        requesterAvatar=requester.avatar if requester else "",
        requesterMajor=requester.major if requester else "",
        ownerId=req.owner_id,
        ownerName=owner.name if owner else "Owner",
        status=req.status,
        message=req.message,
        preferredPickupSlot=req.preferred_pickup_slot,
        pickupLocation=req.pickup_location,
        handoverPin=req.handover_pin,
        requestedAt=req.requested_at.isoformat(),
        updatedAt=req.updated_at.isoformat(),
    )


@app.get("/api/v1/health")
def health_check():
    return {"status": "ok", "service": "SUSPLY API", "version": "1.0.0"}


# -------------------- Auth --------------------
@app.post("/api/v1/auth/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    email = payload.email.lower()
    if settings.enforce_edu_email and not (
        email.endswith(".edu") or "univ" in email or "campus" in email
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please register with a valid institutional student email (.edu).",
        )
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    user = User(
        id=f"user-{uuid.uuid4().hex[:8]}",
        name=payload.name.strip(),
        email=email,
        password_hash=hash_password(payload.password),
        college=payload.college,
        major=payload.major,
        graduation_year=payload.graduation_year,
        role="student",
        verified=True,
        avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        student_id=payload.student_id or f"STU-{random.randint(10000, 99999)}",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id, user.role)
    return TokenResponse(access_token=token, user=serialize_user(user))


@app.post("/api/v1/auth/login", response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower()).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )
    token = create_access_token(user.id, user.role)
    return TokenResponse(access_token=token, user=serialize_user(user))


@app.get("/api/v1/auth/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user)):
    return serialize_user(current_user)


# -------------------- Items --------------------
@app.get("/api/v1/items", response_model=list[ItemOut])
def list_items(
    q: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    condition: Optional[str] = Query(default=None),
    listing_type: Optional[str] = Query(default=None),
    max_price: Optional[float] = Query(default=None),
    only_available: bool = Query(default=False),
    sort: str = Query(default="newest"),
    db: Session = Depends(get_db),
):
    query = db.query(Item)
    if category and category != "All":
        query = query.filter(Item.category == category)
    if condition and condition != "All":
        query = query.filter(Item.condition == condition)
    if listing_type and listing_type != "All":
        query = query.filter(Item.listing_type == listing_type)
    if only_available:
        query = query.filter(Item.status == "AVAILABLE")

    rows = query.all()
    if q:
        needle = q.lower()
        rows = [
            r
            for r in rows
            if needle in r.title.lower()
            or needle in r.description.lower()
            or needle in r.category.lower()
            or needle in r.pickup_location.lower()
        ]
    if max_price is not None:
        rows = [r for r in rows if r.listing_type != "Resale" or (r.price or 0) <= max_price]

    if sort == "price-low":
        rows.sort(key=lambda r: float(r.price or 0))
    elif sort == "price-high":
        rows.sort(key=lambda r: float(r.price or 0), reverse=True)
    elif sort == "saved":
        rows.sort(key=lambda r: r.saved_count, reverse=True)
    else:
        rows.sort(key=lambda r: r.created_at, reverse=True)

    return [serialize_item(r, db) for r in rows]


@app.get("/api/v1/items/{item_id}", response_model=ItemOut)
def get_item(item_id: str, db: Session = Depends(get_db)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found.")
    return serialize_item(item, db)


@app.post("/api/v1/items", response_model=ItemOut, status_code=status.HTTP_201_CREATED)
def create_item(
    payload: ItemCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    analysis = analyze_listing_text(payload.title, payload.description)
    default_img = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80"
    item = Item(
        id=f"item-{uuid.uuid4().hex[:8]}",
        title=payload.title.strip(),
        category=payload.category,
        description=payload.description.strip(),
        condition=payload.condition,
        listing_type=payload.listingType,
        price=float(payload.price or 0) if payload.listingType == "Resale" else 0.0,
        desired_exchange_for=payload.desiredExchangeFor,
        images_json=json.dumps(payload.images or [default_img]),
        owner_id=current_user.id,
        pickup_location=payload.pickupLocation,
        status="AVAILABLE",
        co2_saved_kg=analysis["estimatedCarbonOffsetKg"],
        waste_diverted_kg=analysis["wasteDivertedKg"],
        money_saved_estimate=analysis["estimatedMoneySavedUSD"],
    )
    current_user.items_listed_count += 1
    current_user.eco_points += 25
    db.add(item)
    db.commit()
    db.refresh(item)
    return serialize_item(item, db)


@app.delete("/api/v1/items/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_item(
    item_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found.")
    if item.owner_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this item.")
    db.delete(item)
    db.commit()


@app.post("/api/v1/items/{item_id}/save")
def toggle_save_item(
    item_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found.")
    existing = (
        db.query(SavedItem)
        .filter(SavedItem.user_id == current_user.id, SavedItem.item_id == item_id)
        .first()
    )
    if existing:
        db.delete(existing)
        item.saved_count = max(0, item.saved_count - 1)
        saved = False
    else:
        db.add(SavedItem(user_id=current_user.id, item_id=item_id))
        item.saved_count += 1
        saved = True
    db.commit()
    return {"itemId": item_id, "saved": saved, "savedCount": item.saved_count}


# -------------------- Requests & Handover PIN --------------------
@app.get("/api/v1/requests", response_model=list[RequestOut])
def list_requests(
    scope: str = Query(default="all"),  # all | incoming | outgoing
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(ExchangeRequest)
    if scope == "incoming":
        query = query.filter(ExchangeRequest.owner_id == current_user.id)
    elif scope == "outgoing":
        query = query.filter(ExchangeRequest.requester_id == current_user.id)
    elif current_user.role != "admin":
        query = query.filter(
            (ExchangeRequest.owner_id == current_user.id)
            | (ExchangeRequest.requester_id == current_user.id)
        )
    rows = query.order_by(ExchangeRequest.requested_at.desc()).all()
    return [serialize_request(r, db) for r in rows]


@app.post("/api/v1/requests", response_model=RequestOut, status_code=status.HTTP_201_CREATED)
def create_request(
    payload: RequestCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = db.query(Item).filter(Item.id == payload.itemId).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found.")
    if item.owner_id == current_user.id:
        raise HTTPException(status_code=400, detail="You cannot request your own item.")
    if item.status != "AVAILABLE":
        raise HTTPException(status_code=400, detail="Item is not currently available.")

    pin = f"{random.randint(1000, 9999)}"
    req = ExchangeRequest(
        id=f"req-{uuid.uuid4().hex[:8]}",
        item_id=item.id,
        requester_id=current_user.id,
        owner_id=item.owner_id,
        status="REQUESTED",
        message=payload.message or f"Hi! I would like to request '{item.title}'.",
        preferred_pickup_slot=payload.preferredPickupSlot,
        pickup_location=item.pickup_location,
        handover_pin=pin,
    )
    item.status = "REQUESTED"
    db.add(req)
    db.add(
        Notification(
            id=f"notif-{uuid.uuid4().hex[:8]}",
            user_id=item.owner_id,
            title="New Reuse Request Received!",
            message=f"{current_user.name} requested '{item.title}'.",
            type="request_received",
            related_request_id=req.id,
            related_item_id=item.id,
        )
    )
    db.commit()
    db.refresh(req)
    return serialize_request(req, db)


@app.patch("/api/v1/requests/{request_id}/status", response_model=RequestOut)
def update_request_status(
    request_id: str,
    payload: RequestStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    req = db.query(ExchangeRequest).filter(ExchangeRequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Request not found.")
    if req.owner_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only the item owner can update this request.")

    item = db.query(Item).filter(Item.id == req.item_id).first()
    req.status = payload.status
    if item:
        if payload.status == "ACCEPTED":
            item.status = "ACCEPTED"
            db.add(
                Notification(
                    id=f"notif-{uuid.uuid4().hex[:8]}",
                    user_id=req.requester_id,
                    title="Request Accepted!",
                    message=f"Your request for '{item.title}' was accepted. Handover PIN: {req.handover_pin}.",
                    type="request_accepted",
                    related_request_id=req.id,
                    related_item_id=item.id,
                )
            )
        elif payload.status in ("REJECTED", "CANCELLED"):
            item.status = "AVAILABLE"

    db.commit()
    db.refresh(req)
    return serialize_request(req, db)


@app.post("/api/v1/requests/{request_id}/verify", response_model=RequestOut)
def verify_handover(
    request_id: str,
    payload: HandoverVerify,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    req = db.query(ExchangeRequest).filter(ExchangeRequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Request not found.")
    if req.owner_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only the item owner can verify handover.")
    if req.handover_pin != payload.pin.strip():
        raise HTTPException(status_code=400, detail="Incorrect 4-digit Handover PIN.")

    req.status = "HANDED OVER"
    item = db.query(Item).filter(Item.id == req.item_id).first()
    if item:
        item.status = "HANDED OVER"

    metrics = db.query(SustainabilityMetric).filter(SustainabilityMetric.id == 1).first()
    saved_dollar = float(item.money_saved_estimate) if item else 35.0
    if metrics:
        metrics.total_items_reused += 1
        metrics.co2_saved_kg = round(metrics.co2_saved_kg + (item.co2_saved_kg if item else 7.8), 1)
        metrics.waste_diverted_kg = round(
            metrics.waste_diverted_kg + (item.waste_diverted_kg if item else 0.85), 2
        )
        metrics.total_money_saved_usd = round(metrics.total_money_saved_usd + saved_dollar, 0)
        metrics.sdg12_pledges_count += 1

    current_user.exchanges_completed += 1
    current_user.money_saved += saved_dollar
    current_user.eco_points += 60

    db.add(
        Notification(
            id=f"notif-{uuid.uuid4().hex[:8]}",
            user_id=req.requester_id,
            title="Handover Completed!",
            message=f"Successfully verified handover of '{item.title if item else 'item'}'.",
            type="item_handed_over",
            related_request_id=req.id,
        )
    )
    db.commit()
    db.refresh(req)
    return serialize_request(req, db)


# -------------------- Notifications --------------------
@app.get("/api/v1/notifications", response_model=list[NotificationOut])
def list_notifications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(Notification)
        .filter(Notification.user_id == current_user.id)
        .order_by(Notification.created_at.desc())
        .all()
    )
    return [
        NotificationOut(
            id=n.id,
            userId=n.user_id,
            title=n.title,
            message=n.message,
            type=n.type,
            createdAt=n.created_at.isoformat(),
            read=n.is_read,
            relatedRequestId=n.related_request_id,
            relatedItemId=n.related_item_id,
        )
        for n in rows
    ]


@app.patch("/api/v1/notifications/{notification_id}/read")
def mark_notification_read(
    notification_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    notif = (
        db.query(Notification)
        .filter(Notification.id == notification_id, Notification.user_id == current_user.id)
        .first()
    )
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found.")
    notif.is_read = True
    db.commit()
    return {"id": notification_id, "read": True}


# -------------------- Reports & Admin Moderation --------------------
@app.post("/api/v1/reports", response_model=ReportOut, status_code=status.HTTP_201_CREATED)
def create_report(
    payload: ReportCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = db.query(Item).filter(Item.id == payload.itemId).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found.")
    rep = ReportedListing(
        id=f"rep-{uuid.uuid4().hex[:8]}",
        item_id=item.id,
        item_title=item.title,
        reporter_id=current_user.id,
        reporter_name=current_user.name,
        reason=payload.reason,
        details=payload.details,
        status="PENDING",
    )
    item.is_reported = True
    db.add(rep)
    db.commit()
    db.refresh(rep)
    return ReportOut(
        id=rep.id,
        itemId=rep.item_id,
        itemTitle=rep.item_title,
        reporterId=rep.reporter_id,
        reporterName=rep.reporter_name,
        reason=rep.reason,
        details=rep.details,
        reportedAt=rep.reported_at.isoformat(),
        status=rep.status,
    )


@app.get("/api/v1/admin/reports", response_model=list[ReportOut])
def admin_list_reports(
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    rows = db.query(ReportedListing).order_by(ReportedListing.reported_at.desc()).all()
    return [
        ReportOut(
            id=r.id,
            itemId=r.item_id,
            itemTitle=r.item_title,
            reporterId=r.reporter_id,
            reporterName=r.reporter_name,
            reason=r.reason,
            details=r.details,
            reportedAt=r.reported_at.isoformat(),
            status=r.status,
        )
        for r in rows
    ]


@app.patch("/api/v1/admin/reports/{report_id}")
def admin_resolve_report(
    report_id: str,
    payload: ReportResolve,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    rep = db.query(ReportedListing).filter(ReportedListing.id == report_id).first()
    if not rep:
        raise HTTPException(status_code=404, detail="Report not found.")
    rep.status = "DISMISSED" if payload.action == "DISMISS" else "REMOVED"
    if payload.action == "REMOVE":
        item = db.query(Item).filter(Item.id == rep.item_id).first()
        if item:
            db.delete(item)
    db.commit()
    return {"id": report_id, "status": rep.status}


@app.get("/api/v1/admin/users", response_model=list[UserOut])
def admin_list_users(_: User = Depends(require_admin), db: Session = Depends(get_db)):
    return [serialize_user(u) for u in db.query(User).all()]


# -------------------- Sustainability & AI --------------------
@app.get("/api/v1/sustainability/metrics", response_model=SustainabilityMetricsOut)
def get_sustainability_metrics(db: Session = Depends(get_db)):
    metrics = db.query(SustainabilityMetric).filter(SustainabilityMetric.id == 1).first()
    if not metrics:
        metrics = SustainabilityMetric(id=1)
        db.add(metrics)
        db.commit()
        db.refresh(metrics)
    return SustainabilityMetricsOut(
        totalItemsReused=metrics.total_items_reused,
        co2SavedKg=metrics.co2_saved_kg,
        wasteDivertedKg=metrics.waste_diverted_kg,
        totalMoneySavedUSD=metrics.total_money_saved_usd,
        activeStudents=metrics.active_students,
        sdg12PledgesCount=metrics.sdg12_pledges_count,
        isSampleData=metrics.is_sample_data,
    )


@app.post("/api/v1/ai/analyze-item", response_model=AIAnalyzeResponse)
def ai_analyze_item(payload: AIAnalyzeRequest):
    return analyze_listing_text(payload.title, payload.description)


@app.post("/api/v1/ai/parse-search")
def ai_parse_search(payload: AISearchRequest):
    return parse_natural_language_search(payload.query)
