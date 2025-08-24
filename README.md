# Fashion Boutique - E-commerce Platform

A modern, full-stack e-commerce platform for women's clothing with separate admin and client portals.

## 🏗️ Architecture

This project consists of two main services:

### 1. **Admin Portal** (Backend)
- **Framework**: FastAPI
- **Database**: PostgreSQL/SQLite
- **Port**: 8000
- **Features**: Product management, inventory control, admin dashboard

### 2. **Client Portal** (Frontend)
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Port**: 3000
- **Features**: Product browsing, responsive design, modern UI

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- Python 3.8+
- FastAPI backend running on port 8000

### Frontend Setup
```bash
cd client-portal
npm install
npm run dev
```

### Backend Setup
```bash
# In your backend directory
pip install fastapi uvicorn
uvicorn main:app --reload --port 8000
```

## ✨ Features

- **Responsive Design**: Mobile-first approach
- **Modern UI**: Clean, elegant interface with smooth animations
- **Real-time Updates**: Automatic product synchronization
- **No Authentication Required**: Simple browsing experience
- **Product Management**: Full CRUD operations for admins

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Context API for state management

### Backend
- FastAPI
- SQLAlchemy
- Pydantic models
- CORS middleware enabled

## 📁 Project Structure

```
AYAANA_USER/
├── client-portal/          # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context providers
│   │   └── App.jsx         # Main application
│   ├── package.json
│   └── README.md
└── [backend-directory]/    # FastAPI backend
    ├── main.py
    └── requirements.txt
```

## 🌐 API Endpoints

- `GET /api/products` - Fetch all products
- `GET /api/products/{id}` - Fetch specific product
- `POST /api/products` - Create new product (admin only)
- `PUT /api/products/{id}` - Update product (admin only)
- `DELETE /api/products/{id}` - Delete product (admin only)

## 🔧 Configuration

### CORS Setup
The backend includes CORS middleware to allow frontend requests:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## 📱 Screenshots

- **Homepage**: Product grid layout with responsive design
- **Product Details**: Comprehensive product information display
- **Admin Dashboard**: Product management interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is part of the Fashion Boutique e-commerce platform.

## 👨‍💻 Author

**Anirudhani01** - [GitHub Profile](https://github.com/Anirudhani01)

---

⭐ **Star this repository if you find it helpful!**
