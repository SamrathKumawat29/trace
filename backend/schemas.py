# =========================================================
# IMPORTS
# =========================================================

from pydantic import BaseModel
from typing import Optional
from typing import List
from datetime import datetime


# =========================================================
# TOKEN SCHEMAS
# =========================================================

class Token(BaseModel):

    access_token: str

    token_type: str = "bearer"


class TokenData(BaseModel):

    username: Optional[str] = None

    role: Optional[str] = None


# =========================================================
# USER SCHEMAS
# =========================================================

class UserBase(BaseModel):

    username: str

    role: str


class UserCreate(UserBase):

    password: str


class UserLogin(BaseModel):

    username: str

    password: str


class UserProfile(UserBase):

    id: int

    created_at: Optional[datetime] = None

    class Config:

        from_attributes = True


# =========================================================
# PRODUCT SCHEMAS
# =========================================================

class ProductBase(BaseModel):

    product_name: str

    crop_type: Optional[str] = None

    quantity: Optional[str] = None

    notes: Optional[str] = None

    image_url: Optional[str] = None


class ProductCreate(ProductBase):

    pass


class ProductResponse(ProductBase):

    id: int

    batch_number: str

    current_stage: str

    current_location: Optional[str] = None

    verification_status: str

    tracking_status: str

    created_at: Optional[datetime] = None

    class Config:

        from_attributes = True


# =========================================================
# FARMER SCHEMAS
# =========================================================

class FarmerDataBase(BaseModel):

    farmer_name: str

    farm_location: str

    seed_planting_date: str

    harvest_date: str

    fertilizers_used: Optional[str] = None

    pesticides_used: Optional[str] = None


class FarmerDataCreate(FarmerDataBase):

    product_id: int


class FarmerResponse(FarmerDataBase):

    growing_period: str

    class Config:

        from_attributes = True


# =========================================================
# PROCESSOR SCHEMAS
# =========================================================

class ProcessorDataBase(BaseModel):

    processor_name: str

    processing_method: str

    packaging_details: str

    quality_check: str

    manufacturing_date: str

    expiry_date: str

    packet_quantity: str

    storage_details: Optional[str] = None

    additional_notes: Optional[str] = None


class ProcessorDataCreate(ProcessorDataBase):

    product_id: int


class ProcessorResponse(ProcessorDataBase):

    class Config:

        from_attributes = True


# =========================================================
# TRANSPORT SCHEMAS
# =========================================================

class TransportDataBase(BaseModel):

    vehicle_number: str

    driver_name: str

    source: Optional[str] = None

    temperature: Optional[str] = None

    dispatch_date: str

    destination: str

    delivery_status: Optional[str] = "In Transit"

    live_status: Optional[str] = None


class TransportDataCreate(TransportDataBase):

    product_id: int


class TransportResponse(TransportDataBase):

    class Config:

        from_attributes = True


# =========================================================
# RETAILER SCHEMAS
# =========================================================

class RetailerDataBase(BaseModel):

    retailer_name: str

    shop_location: str

    shelf_date: str

    selling_status: Optional[str] = "Available"

    expiry_information: Optional[str] = None

    retail_notes: Optional[str] = None


class RetailerDataCreate(RetailerDataBase):

    product_id: int


class RetailerResponse(RetailerDataBase):

    class Config:

        from_attributes = True


# =========================================================
# TIMELINE SCHEMAS
# =========================================================

class TrackingUpdateResponse(BaseModel):

    id: int

    role: str

    title: str

    description: str

    timestamp: Optional[datetime] = None

    class Config:

        from_attributes = True


# =========================================================
# ACTIVITY LOG SCHEMAS
# =========================================================

class ActivityLogResponse(BaseModel):

    id: int

    activity: str

    created_by: str

    timestamp: Optional[datetime] = None

    class Config:

        from_attributes = True


# =========================================================
# TRACEABILITY RESPONSE
# =========================================================

class TraceabilityResponse(BaseModel):

    product: Optional[ProductResponse] = None

    farmer: Optional[FarmerResponse] = None

    processor: Optional[ProcessorResponse] = None

    transport: Optional[TransportResponse] = None

    retailer: Optional[RetailerResponse] = None

    timeline: List[TrackingUpdateResponse] = []

    activity_logs: List[ActivityLogResponse] = []


# =========================================================
# BATCH CARD RESPONSE
# =========================================================

class BatchCardResponse(BaseModel):

    id: int

    product_name: str

    batch_number: str

    current_stage: str

    current_location: Optional[str] = None

    verification_status: str

    tracking_status: str

    created_at: Optional[datetime] = None

    class Config:

        from_attributes = True


# =========================================================
# DASHBOARD RESPONSE
# =========================================================

class DashboardResponse(BaseModel):

    total_batches: int

    completed_batches: int

    pending_batches: int

    batches: List[BatchCardResponse] = []


# =========================================================
# COMMON MESSAGE RESPONSE
# =========================================================

class MessageResponse(BaseModel):

    message: str