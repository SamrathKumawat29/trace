# =========================================================
# IMPORT REQUIRED SQLALCHEMY TOOLS
# =========================================================

from sqlalchemy import create_engine

from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

from sqlalchemy.exc import SQLAlchemyError


# =========================================================
# DATABASE URL
# =========================================================

DATABASE_URL = "sqlite:///./traceability.db"


# =========================================================
# CREATE DATABASE ENGINE
# =========================================================

engine = create_engine(

    DATABASE_URL,

    connect_args={
        "check_same_thread": False
    },

    pool_pre_ping=True,

    future=True,

    echo=False

)


# =========================================================
# SESSION FACTORY
# =========================================================

SessionLocal = sessionmaker(

    autocommit=False,

    autoflush=False,

    bind=engine

)


# =========================================================
# BASE CLASS
# =========================================================

Base = declarative_base()


# =========================================================
# DATABASE DEPENDENCY
# =========================================================

def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()


# =========================================================
# DATABASE CONNECTION TEST
# =========================================================

def test_database_connection():

    db = None

    try:

        db = SessionLocal()

        db.execute("SELECT 1")

        print("✅ Database connected successfully")

    except SQLAlchemyError as error:

        print("❌ Database connection failed")

        print(error)

    finally:

        if db:

            db.close()