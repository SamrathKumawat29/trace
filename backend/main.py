# =========================================================
# IMPORT REQUIRED FASTAPI TOOLS
# =========================================================

from fastapi import FastAPI
from fastapi import Depends
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session


# =========================================================
# IMPORT SECURITY TOOLS
# =========================================================

from jose import jwt
from passlib.context import CryptContext


# =========================================================
# IMPORT PYTHON TOOLS
# =========================================================

from datetime import datetime
from datetime import timedelta


# =========================================================
# IMPORT PROJECT FILES
# =========================================================

import models
import schemas

from database import engine
from database import get_db


# =========================================================
# CREATE DATABASE TABLES
# =========================================================

models.Base.metadata.create_all(bind=engine)


# =========================================================
# CREATE FASTAPI APP
# =========================================================

app = FastAPI()


# =========================================================
# ENABLE CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# JWT CONFIGURATION
# =========================================================

SECRET_KEY = "SMART_TRACEABILITY_SECRET_KEY"

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24


# =========================================================
# PASSWORD HASHING
# =========================================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# =========================================================
# HASH PASSWORD
# =========================================================

def hash_password(password: str):

    return pwd_context.hash(password)


# =========================================================
# VERIFY PASSWORD
# =========================================================

def verify_password(
    plain_password,
    hashed_password
):

    return pwd_context.verify(
        plain_password,
        hashed_password
    )


# =========================================================
# CREATE JWT TOKEN
# =========================================================

def create_access_token(data: dict):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire
    })

    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt


# =========================================================
# GENERATE UNIQUE BATCH NUMBER
# =========================================================

def generate_batch_number(db: Session):

    year = datetime.now().year

    total_batches = db.query(
        models.Product
    ).count() + 1

    return f"FARM-{year}-{total_batches:04}"


# =========================================================
# ADD TIMELINE EVENT
# =========================================================

def add_timeline_event(

    db: Session,

    product_id: int,

    role: str,

    title: str,

    description: str

):

    timeline = models.TrackingUpdate(

        product_id=product_id,

        role=role,

        title=title,

        description=description

    )

    db.add(timeline)

    db.commit()


# =========================================================
# ADD ACTIVITY LOG
# =========================================================

def add_activity_log(

    db: Session,

    product_id: int,

    activity: str,

    created_by: str

):

    log = models.ActivityLog(

        product_id=product_id,

        activity=activity,

        created_by=created_by

    )

    db.add(log)

    db.commit()


# =========================================================
# HOME API
# =========================================================

@app.get("/")
def home():

    return {
        "message": "Smart Traceability API Running"
    }


# =========================================================
# REGISTER USER
# =========================================================

@app.post("/register")
def register_user(

    user: schemas.UserCreate,

    db: Session = Depends(get_db)

):

    existing_user = db.query(
        models.User
    ).filter(
        models.User.username == user.username
    ).first()

    if existing_user:

        return {
            "error": "Username already exists"
        }

    new_user = models.User(

        username=user.username.strip(),

        password=hash_password(user.password),

        role=user.role.lower()

    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {
        "message": "User registered successfully"
    }


# =========================================================
# LOGIN USER
# =========================================================

@app.post("/login")
def login_user(

    user: schemas.UserLogin,

    db: Session = Depends(get_db)

):

    found_user = db.query(
        models.User
    ).filter(
        models.User.username == user.username
    ).first()

    if not found_user:

        return {
            "error": "User not found"
        }

    if not verify_password(
        user.password,
        found_user.password
    ):

        return {
            "error": "Invalid password"
        }

    token = create_access_token({

        "sub": found_user.username,

        "role": found_user.role

    })

    return {

        "message": "Login successful",

        "token": token,

        "role": found_user.role,

        "username": found_user.username

    }


# =========================================================
# CREATE PRODUCT
# =========================================================

@app.post("/products")
def create_product(

    product: schemas.ProductCreate,

    db: Session = Depends(get_db)

):

    batch_number = generate_batch_number(db)

    new_product = models.Product(

        product_name=product.product_name,

        crop_type=product.crop_type,

        quantity=product.quantity,

        notes=product.notes,

        image_url=product.image_url,

        batch_number=batch_number,

        current_stage="Farmer",

        verification_status="Pending"

    )

    db.add(new_product)

    db.commit()

    db.refresh(new_product)

    return {

        "message": "Product created successfully",

        "product_id": new_product.id,

        "batch_number": new_product.batch_number

    }


# =========================================================
# GET ALL PRODUCTS
# =========================================================

@app.get("/products")
def get_all_products(

    db: Session = Depends(get_db)

):

    return db.query(
        models.Product
    ).all()


# =========================================================
# GET ALL BATCHES
# =========================================================

@app.get("/all-batches")
def get_all_batches(

    db: Session = Depends(get_db)

):

    products = db.query(
        models.Product
    ).all()

    all_batches = []

    for product in products:

        farmer = db.query(
            models.FarmerData
        ).filter(
            models.FarmerData.product_id == product.id
        ).first()

        processor = db.query(
            models.ProcessorData
        ).filter(
            models.ProcessorData.product_id == product.id
        ).first()

        transport = db.query(
            models.TransportData
        ).filter(
            models.TransportData.product_id == product.id
        ).first()

        retailer = db.query(
            models.RetailerData
        ).filter(
            models.RetailerData.product_id == product.id
        ).first()

        all_batches.append({

            "product": product,

            "farmer": farmer,

            "processor": processor,

            "transport": transport,

            "retailer": retailer

        })

    return all_batches


# =========================================================
# TRACE PRODUCT
# =========================================================

@app.get("/trace/{batch_number}")
def trace_product(

    batch_number: str,

    db: Session = Depends(get_db)

):

    product = db.query(
        models.Product
    ).filter(
        models.Product.batch_number == batch_number
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    farmer = db.query(
        models.FarmerData
    ).filter(
        models.FarmerData.product_id == product.id
    ).first()

    processor = db.query(
        models.ProcessorData
    ).filter(
        models.ProcessorData.product_id == product.id
    ).first()

    transport = db.query(
        models.TransportData
    ).filter(
        models.TransportData.product_id == product.id
    ).first()

    retailer = db.query(
        models.RetailerData
    ).filter(
        models.RetailerData.product_id == product.id
    ).first()

    timeline = db.query(
        models.TrackingUpdate
    ).filter(
        models.TrackingUpdate.product_id == product.id
    ).all()

    activity_logs = db.query(
        models.ActivityLog
    ).filter(
        models.ActivityLog.product_id == product.id
    ).all()

    return {

        "product": product,

        "farmer": farmer,

        "processor": processor,

        "transport": transport,

        "retailer": retailer,

        "timeline": timeline,

        "activity_logs": activity_logs

    }


# =========================================================
# ADD FARMER DATA
# =========================================================

@app.post("/farmer")
def add_farmer_data(

    farmer: schemas.FarmerDataCreate,

    db: Session = Depends(get_db)

):

    product = db.query(
        models.Product
    ).filter(
        models.Product.id == farmer.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    existing_farmer = db.query(
        models.FarmerData
    ).filter(
        models.FarmerData.product_id == product.id
    ).first()

    if existing_farmer:

        return {
            "error": "Farmer data already exists"
        }

    seed_date = datetime.strptime(
        farmer.seed_planting_date,
        "%Y-%m-%d"
    )

    harvest_date = datetime.strptime(
        farmer.harvest_date,
        "%Y-%m-%d"
    )

    total_days = (
        harvest_date - seed_date
    ).days

    growing_period = f"{total_days} Days"

    farmer_data = models.FarmerData(

        product_id=farmer.product_id,

        farmer_name=farmer.farmer_name,

        farm_location=farmer.farm_location,

        seed_planting_date=farmer.seed_planting_date,

        harvest_date=farmer.harvest_date,

        growing_period=growing_period,

        fertilizers_used=farmer.fertilizers_used,

        pesticides_used=farmer.pesticides_used

    )

    db.add(farmer_data)

    product.current_stage = "Farmer"

    product.current_location = farmer.farm_location

    db.commit()

    db.refresh(farmer_data)

    add_timeline_event(

        db=db,

        product_id=product.id,

        role="Farmer",

        title="Farmer Added Product",

        description=f"""
Farmer: {farmer.farmer_name}

Farm Location: {farmer.farm_location}

Growing Period: {growing_period}
"""

    )

    add_activity_log(

        db=db,

        product_id=product.id,

        activity="Farmer data added",

        created_by=farmer.farmer_name

    )

    return {

        "message": "Farmer data added successfully",

        "growing_period": growing_period

    }


# =========================================================
# ADD PROCESSOR DATA
# =========================================================

@app.post("/processor")
def add_processor_data(

    processor: schemas.ProcessorDataCreate,

    db: Session = Depends(get_db)

):

    product = db.query(
        models.Product
    ).filter(
        models.Product.id == processor.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    existing_processor = db.query(
        models.ProcessorData
    ).filter(
        models.ProcessorData.product_id == product.id
    ).first()

    if existing_processor:

        return {
            "error": "Processor data already exists"
        }

    processor_data = models.ProcessorData(

        product_id=processor.product_id,

        processor_name=processor.processor_name,

        processing_method=processor.processing_method,

        packaging_details=processor.packaging_details,

        quality_check=processor.quality_check,

        manufacturing_date=processor.manufacturing_date,

        expiry_date=processor.expiry_date,

        packet_quantity=processor.packet_quantity,

        storage_details=processor.storage_details,

        additional_notes=processor.additional_notes

    )

    db.add(processor_data)

    product.current_stage = "Processor"

    db.commit()

    db.refresh(processor_data)

    add_timeline_event(

        db=db,

        product_id=product.id,

        role="Processor",

        title="Product Processed",

        description=f"""
Processor: {processor.processor_name}

Method: {processor.processing_method}

Packaging: {processor.packaging_details}
"""

    )

    add_activity_log(

        db=db,

        product_id=product.id,

        activity="Processor stage completed",

        created_by=processor.processor_name

    )

    return {

        "message": "Processor data added successfully",

        "batch_number": product.batch_number

    }


# =========================================================
# ADD TRANSPORT DATA
# =========================================================

@app.post("/transport")
def add_transport_data(

    transport: schemas.TransportDataCreate,

    db: Session = Depends(get_db)

):

    product = db.query(
        models.Product
    ).filter(
        models.Product.id == transport.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    existing_transport = db.query(
        models.TransportData
    ).filter(
        models.TransportData.product_id == product.id
    ).first()

    if existing_transport:

        return {
            "error": "Transport data already exists"
        }

    transport_data = models.TransportData(

        product_id=transport.product_id,

        vehicle_number=transport.vehicle_number,

        driver_name=transport.driver_name,

        source=transport.source,

        temperature=transport.temperature,

        dispatch_date=transport.dispatch_date,

        destination=transport.destination,

        delivery_status=transport.delivery_status,

        live_status=transport.live_status

    )

    db.add(transport_data)

    product.current_stage = "Transport"

    product.current_location = transport.destination

    db.commit()

    db.refresh(transport_data)

    add_timeline_event(

        db=db,

        product_id=product.id,

        role="Transport",

        title="Product Transported",

        description=f"""
Driver: {transport.driver_name}

Vehicle: {transport.vehicle_number}

Destination: {transport.destination}
"""

    )

    add_activity_log(

        db=db,

        product_id=product.id,

        activity="Transport stage completed",

        created_by=transport.driver_name

    )

    return {
        "message": "Transport data added successfully"
    }


# =========================================================
# ADD RETAILER DATA
# =========================================================

@app.post("/retailer")
def add_retailer_data(

    retailer: schemas.RetailerDataCreate,

    db: Session = Depends(get_db)

):

    product = db.query(
        models.Product
    ).filter(
        models.Product.id == retailer.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    existing_retailer = db.query(
        models.RetailerData
    ).filter(
        models.RetailerData.product_id == product.id
    ).first()

    if existing_retailer:

        return {
            "error": "Retailer data already exists"
        }

    retailer_data = models.RetailerData(

        product_id=retailer.product_id,

        retailer_name=retailer.retailer_name,

        shop_location=retailer.shop_location,

        shelf_date=retailer.shelf_date,

        selling_status=retailer.selling_status,

        expiry_information=retailer.expiry_information,

        retail_notes=retailer.retail_notes

    )

    db.add(retailer_data)

    product.current_stage = "Retailer"

    product.current_location = retailer.shop_location

    product.verification_status = "Verified"

    db.commit()

    db.refresh(retailer_data)

    add_timeline_event(

        db=db,

        product_id=product.id,

        role="Retailer",

        title="Product Available In Store",

        description=f"""
Retailer: {retailer.retailer_name}

Location: {retailer.shop_location}

Status: {retailer.selling_status}
"""

    )

    add_activity_log(

        db=db,

        product_id=product.id,

        activity="Retailer stage completed",

        created_by=retailer.retailer_name

    )

    return {

        "message": "Retailer data added successfully",

        "verification_status": "Verified"

    }


# =========================================================
# SEARCH PRODUCTS
# =========================================================

@app.get("/search/{query}")
def search_batches(

    query: str,

    db: Session = Depends(get_db)

):

    products = db.query(
        models.Product
    ).filter(
        models.Product.batch_number.contains(query)
    ).all()

    return products


# =========================================================
# GET BATCH BY NUMBER
# =========================================================

@app.get("/batch/{batch_number}")
def get_batch_by_batch_number(

    batch_number: str,

    db: Session = Depends(get_db)

):

    product = db.query(
        models.Product
    ).filter(
        models.Product.batch_number == batch_number
    ).first()

    if not product:

        return {
            "error": "Batch not found"
        }

    return {

        "id": product.id,

        "batch_number": product.batch_number,

        "product_name": product.product_name,

        "current_stage": product.current_stage

    }


# =========================================================
# DASHBOARD STATS
# =========================================================

@app.get("/dashboard/stats")
def dashboard_stats(

    db: Session = Depends(get_db)

):

    total = db.query(
        models.Product
    ).count()

    verified = db.query(
        models.Product
    ).filter(
        models.Product.verification_status == "Verified"
    ).count()

    pending = total - verified

    return {

        "total_batches": total,

        "completed_batches": verified,

        "pending_batches": pending

    }