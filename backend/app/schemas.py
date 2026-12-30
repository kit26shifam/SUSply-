from typing import Literal, Optional
from pydantic import BaseModel, EmailStr, Field


ItemCategory = Literal[
    "Engineering Textbooks",
    "General Books",
    "Scientific Calculators",
    "Lab Equipment",
    "Lab Coats",
    "Electronics",
    "Stationery",
    "College Accessories",
    "Other Essentials",
]
ItemCondition = Literal["New", "Like New", "Good", "Fair"]
ListingType = Literal["Donate", "Exchange", "Resale"]
ItemStatus = Literal["AVAILABLE", "REQUESTED", "ACCEPTED", "HANDED OVER"]
RequestStatus = Literal["REQUESTED", "ACCEPTED", "REJECTED", "HANDED OVER", "CANCELLED"]
ReportReason = Literal[
    "Misleading Condition",
    "Commercial Reseller",
    "Prohibited / Inappropriate",
    "Unresponsive Owner",
    "Other",
]


class UserRegister(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)
    college: str = "Main Campus"
    major: str = "Undeclared"
    graduation_year: str = "2027"
    student_id: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    name: str
    email: str
    college: str
    major: str
    graduationYear: str
    role: Literal["student", "admin"]
    verified: bool
    avatar: str
    studentId: str
    itemsListedCount: int
    exchangesCompleted: int
    moneySaved: float
    ecoPoints: int
    trustScore: float
    joinedDate: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class EcoImpactOut(BaseModel):
    co2SavedKg: float
    wasteDivertedKg: float
    moneySavedEstimate: float


class ItemCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=255)
    category: ItemCategory
    description: str = Field(..., min_length=5, max_length=2000)
    condition: ItemCondition
    listingType: ListingType
    price: Optional[float] = Field(default=0, ge=0, le=500)
    desiredExchangeFor: Optional[str] = None
    images: list[str] = Field(default_factory=list)
    pickupLocation: str = Field(..., min_length=2, max_length=255)


class ItemOut(BaseModel):
    id: str
    title: str
    category: str
    description: str
    condition: str
    listingType: str
    price: float
    desiredExchangeFor: Optional[str] = None
    images: list[str]
    ownerId: str
    ownerName: str
    ownerAvatar: str
    ownerCollege: str
    ownerMajor: str
    ownerRating: float
    pickupLocation: str
    status: str
    createdAt: str
    savedCount: int
    ecoSavings: EcoImpactOut
    isReported: bool = False


class RequestCreate(BaseModel):
    itemId: str
    message: str = ""
    preferredPickupSlot: str = "Anytime this week"


class RequestStatusUpdate(BaseModel):
    status: RequestStatus


class HandoverVerify(BaseModel):
    pin: str = Field(..., min_length=4, max_length=4)


class RequestOut(BaseModel):
    id: str
    itemId: str
    itemTitle: str
    itemCategory: str
    itemImage: str
    itemPrice: float
    listingType: str
    requesterId: str
    requesterName: str
    requesterAvatar: str
    requesterMajor: str
    ownerId: str
    ownerName: str
    status: str
    message: str
    preferredPickupSlot: str
    pickupLocation: str
    handoverPin: str
    requestedAt: str
    updatedAt: str


class NotificationOut(BaseModel):
    id: str
    userId: str
    title: str
    message: str
    type: str
    createdAt: str
    read: bool
    relatedRequestId: Optional[str] = None
    relatedItemId: Optional[str] = None


class ReportCreate(BaseModel):
    itemId: str
    reason: ReportReason
    details: str = Field(default="", max_length=1000)


class ReportResolve(BaseModel):
    action: Literal["DISMISS", "REMOVE"]


class ReportOut(BaseModel):
    id: str
    itemId: str
    itemTitle: str
    reporterId: str
    reporterName: str
    reason: str
    details: str
    reportedAt: str
    status: str


class SustainabilityMetricsOut(BaseModel):
    totalItemsReused: int
    co2SavedKg: float
    wasteDivertedKg: float
    totalMoneySavedUSD: float
    activeStudents: int
    sdg12PledgesCount: int
    isSampleData: bool


class AIAnalyzeRequest(BaseModel):
    title: str
    description: str = ""


class AIAnalyzeResponse(BaseModel):
    suggestedCategory: str
    suggestedCondition: str
    suggestedPriceRange: dict[str, int]
    estimatedCarbonOffsetKg: float
    wasteDivertedKg: float
    estimatedMoneySavedUSD: float
    tags: list[str]
    isSimulated: bool = True


class AISearchRequest(BaseModel):
    query: str
