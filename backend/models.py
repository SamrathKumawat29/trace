# =========================================================
# IMPORT REQUIRED SQLALCHEMY TOOLS
# =========================================================

from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey
from sqlalchemy import Text
from sqlalchemy import DateTime

from sqlalchemy.sql import func

from sqlalchemy.orm import relationship

from database import Base


# =========================================================
# PRODUCT TABLE
# =========================================================

class Product(Base):

    __tablename__ = "products"

    # =====================================================
    # PRIMARY KEY
    # =====================================================

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    # =====================================================
    # PRODUCT DETAILS
    # =====================================================

    product_name = Column(
        String,
        nullable=False,
        index=True
    )

    crop_type = Column(
        String,
        nullable=True
    )

    quantity = Column(
        String,
        nullable=True
    )

    notes = Column(
        Text,
        nullable=True
    )

    image_url = Column(
        String,
        nullable=True
    )

    # =====================================================
    # UNIQUE BATCH NUMBER
    # =====================================================

    batch_number = Column(
        String,
        unique=True,
        nullable=False,
        index=True
    )

    # =====================================================
    # TRACKING STATUS
    # =====================================================

    current_stage = Column(
        String,
        default="Farmer"
    )

    current_location = Column(
        String,
        nullable=True
    )

    verification_status = Column(
        String,
        default="Pending"
    )

    tracking_status = Column(
        String,
        default="Created"
    )

    # =====================================================
    # CREATED TIME
    # =====================================================

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    # =====================================================
    # RELATIONSHIPS
    # =====================================================

    farmer = relationship(
        "FarmerData",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )

    processor = relationship(
        "ProcessorData",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )

    transport = relationship(
        "TransportData",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )

    retailer = relationship(
        "RetailerData",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )

    timeline = relationship(
        "TrackingUpdate",
        back_populates="product",
        cascade="all, delete-orphan",
        order_by="TrackingUpdate.timestamp"
    )

    activity_logs = relationship(
        "ActivityLog",
        back_populates="product",
        cascade="all, delete-orphan",
        order_by="ActivityLog.timestamp"
    )


# =========================================================
# FARMER TABLE
# =========================================================

class FarmerData(Base):

    __tablename__ = "farmer_data"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id = Column(
        Integer,
        ForeignKey(
            "products.id",
            ondelete="CASCADE"
        ),
        unique=True,
        nullable=False
    )

    farmer_name = Column(
        String,
        nullable=False
    )

    farm_location = Column(
        String,
        nullable=False
    )

    seed_planting_date = Column(
        String,
        nullable=False
    )

    harvest_date = Column(
        String,
        nullable=False
    )

    growing_period = Column(
        String,
        nullable=False
    )

    fertilizers_used = Column(
        String,
        nullable=True
    )

    pesticides_used = Column(
        String,
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    product = relationship(
        "Product",
        back_populates="farmer"
    )


# =========================================================
# PROCESSOR TABLE
# =========================================================

class ProcessorData(Base):

    __tablename__ = "processor_data"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id = Column(
        Integer,
        ForeignKey(
            "products.id",
            ondelete="CASCADE"
        ),
        unique=True,
        nullable=False
    )

    processor_name = Column(
        String,
        nullable=False
    )

    processing_method = Column(
        String,
        nullable=False
    )

    packaging_details = Column(
        String,
        nullable=False
    )

    quality_check = Column(
        String,
        nullable=False
    )

    manufacturing_date = Column(
        String,
        nullable=False
    )

    expiry_date = Column(
        String,
        nullable=False
    )

    packet_quantity = Column(
        String,
        nullable=False
    )

    storage_details = Column(
        Text,
        nullable=True
    )

    additional_notes = Column(
        Text,
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    product = relationship(
        "Product",
        back_populates="processor"
    )


# =========================================================
# TRANSPORT TABLE
# =========================================================

class TransportData(Base):

    __tablename__ = "transport_data"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id = Column(
        Integer,
        ForeignKey(
            "products.id",
            ondelete="CASCADE"
        ),
        unique=True,
        nullable=False
    )

    vehicle_number = Column(
        String,
        nullable=False
    )

    driver_name = Column(
        String,
        nullable=False
    )

    source = Column(
        String,
        nullable=True
    )

    destination = Column(
        String,
        nullable=False
    )

    temperature = Column(
        String,
        nullable=True
    )

    dispatch_date = Column(
        String,
        nullable=False
    )

    delivery_status = Column(
        String,
        default="In Transit"
    )

    live_status = Column(
        String,
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    product = relationship(
        "Product",
        back_populates="transport"
    )


# =========================================================
# RETAILER TABLE
# =========================================================

class RetailerData(Base):

    __tablename__ = "retailer_data"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id = Column(
        Integer,
        ForeignKey(
            "products.id",
            ondelete="CASCADE"
        ),
        unique=True,
        nullable=False
    )

    retailer_name = Column(
        String,
        nullable=False
    )

    shop_location = Column(
        String,
        nullable=False
    )

    shelf_date = Column(
        String,
        nullable=False
    )

    selling_status = Column(
        String,
        default="Available"
    )

    expiry_information = Column(
        String,
        nullable=True
    )

    retail_notes = Column(
        Text,
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    product = relationship(
        "Product",
        back_populates="retailer"
    )


# =========================================================
# TRACKING TIMELINE TABLE
# =========================================================

class TrackingUpdate(Base):

    __tablename__ = "tracking_updates"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id = Column(
        Integer,
        ForeignKey(
            "products.id",
            ondelete="CASCADE"
        ),
        nullable=False
    )

    role = Column(
        String,
        nullable=False
    )

    title = Column(
        String,
        nullable=False
    )

    description = Column(
        Text,
        nullable=False
    )

    timestamp = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    product = relationship(
        "Product",
        back_populates="timeline"
    )


# =========================================================
# ACTIVITY LOG TABLE
# =========================================================

class ActivityLog(Base):

    __tablename__ = "activity_logs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id = Column(
        Integer,
        ForeignKey(
            "products.id",
            ondelete="CASCADE"
        ),
        nullable=False
    )

    activity = Column(
        Text,
        nullable=False
    )

    created_by = Column(
        String,
        nullable=False
    )

    timestamp = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    product = relationship(
        "Product",
        back_populates="activity_logs"
    )


# =========================================================
# USER TABLE
# =========================================================

class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String,
        unique=True,
        nullable=False,
        index=True
    )

    password = Column(
        String,
        nullable=False
    )

    role = Column(
        String,
        nullable=False,
        index=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )