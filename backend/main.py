from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import SessionLocal, engine
import models
import schemas

# =====================================================
# CREATE DATABASE
# =====================================================

models.Base.metadata.create_all(bind=engine)

# =====================================================
# FASTAPI APP
# =====================================================

app = FastAPI()

# =====================================================
# CORS FIX
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================================
# DATABASE SESSION
# =====================================================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()

# =====================================================
# HOME ROUTE
# =====================================================

@app.get("/")
def home():

    return {
        "message": "Smart Traceability Backend Running"
    }

# =====================================================
# REGISTER
# =====================================================

@app.post("/register")
def register(
    user: schemas.UserCreate,
    db: Session = Depends(get_db)
):

    existing_user = db.query(models.User).filter(
        models.User.username == user.username
    ).first()

    if existing_user:

        return {
            "error": "Username already exists"
        }

    new_user = models.User(

        username=user.username,
        password=user.password,
        role=user.role

    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {
        "message": "User registered successfully"
    }

# =====================================================
# LOGIN
# =====================================================

@app.post("/login")
def login(
    user: schemas.UserLogin,
    db: Session = Depends(get_db)
):

    existing_user = db.query(models.User).filter(
        models.User.username == user.username,
        models.User.password == user.password
    ).first()

    if not existing_user:

        return {
            "error": "Invalid username or password"
        }

    return {

        "message": "Login successful",

        "user": {

            "id": existing_user.id,
            "username": existing_user.username,
            "role": existing_user.role

        }

    }

# =====================================================
# FARMER ENTRY
# =====================================================

@app.post("/farmer")
def create_farmer(
    farmer: schemas.FarmerCreate,
    db: Session = Depends(get_db)
):

    new_product = models.Product(

        batch_number=farmer.batch_number,
        product_name=farmer.product_name,
        crop_type=farmer.crop_type,
        quantity=farmer.quantity,
        current_stage="Farmer"

    )

    db.add(new_product)

    db.commit()

    db.refresh(new_product)

    farmer_entry = models.Farmer(

        product_id=new_product.id,

        farmer_name=farmer.farmer_name,
        farm_location=farmer.farm_location,
        seed_planting_date=farmer.seed_planting_date,
        harvest_date=farmer.harvest_date,
        growing_period=farmer.growing_period,
        fertilizers_used=farmer.fertilizers_used

    )

    db.add(farmer_entry)

    db.commit()

    return {

        "message": "Farmer data added",

        "batch_number": new_product.batch_number

    }

# =====================================================
# PROCESSOR ENTRY
# =====================================================

@app.post("/processor")
def create_processor(
    processor: schemas.ProcessorCreate,
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.id == processor.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    processor_entry = models.Processor(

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

    product.current_stage = "Processor"

    db.add(processor_entry)

    db.commit()

    return {
        "message": "Processor data added"
    }

# =====================================================
# TRANSPORT ENTRY
# =====================================================

@app.post("/transport")
def create_transport(
    transport: schemas.TransportCreate,
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.id == transport.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    transport_entry = models.Transport(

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

    product.current_stage = "Transport"

    db.add(transport_entry)

    db.commit()

    return {
        "message": "Transport data added"
    }

# =====================================================
# RETAILER ENTRY
# =====================================================

@app.post("/retailer")
def create_retailer(
    retailer: schemas.RetailerCreate,
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.id == retailer.product_id
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    retailer_entry = models.Retailer(

        product_id=retailer.product_id,

        retailer_name=retailer.retailer_name,
        shop_location=retailer.shop_location,
        shelf_date=retailer.shelf_date,
        selling_status=retailer.selling_status,
        expiry_information=retailer.expiry_information,
        retail_notes=retailer.retail_notes

    )

    product.current_stage = "Retailer"

    db.add(retailer_entry)

    db.commit()

    return {
        "message": "Retailer data added"
    }

# =====================================================
# TRACE PRODUCT
# =====================================================

@app.get("/trace/{batch_number}")
def trace_product(
    batch_number: str,
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.batch_number == batch_number
    ).first()

    if not product:

        return {
            "error": "Product not found"
        }

    farmer = db.query(models.Farmer).filter(
        models.Farmer.product_id == product.id
    ).first()

    processor = db.query(models.Processor).filter(
        models.Processor.product_id == product.id
    ).first()

    transport = db.query(models.Transport).filter(
        models.Transport.product_id == product.id
    ).first()

    retailer = db.query(models.Retailer).filter(
        models.Retailer.product_id == product.id
    ).first()

    return {

        "product": product,

        "farmer": farmer,

        "processor": processor,

        "transport": transport,

        "retailer": retailer

    }
