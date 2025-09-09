#!/bin/bash
echo "🚀 Setting up Vishleshak AI Platform..."

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

print_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
print_error() { echo -e "${RED}[ERROR]${NC} $1"; }
print_info() { echo -e "${BLUE}[INFO]${NC} $1"; }

# Check Java
if command -v java &> /dev/null && command -v javac &> /dev/null; then
    print_success "Java found ($(java -version 2>&1 | head -n 1))"
else
    print_error "Java JDK 11+ required. Download from: https://adoptium.net/"
    exit 1
fi

# Check Node.js
if command -v node &> /dev/null && command -v npm &> /dev/null; then
    print_success "Node.js found ($(node -v))"
else
    print_error "Node.js 16+ required. Download from: https://nodejs.org/"
    exit 1
fi

# Check Python
if command -v python3 &> /dev/null && command -v pip3 &> /dev/null; then
    print_success "Python found ($(python3 --version))"
    PYTHON_CMD="python3"
    PIP_CMD="pip3"
elif command -v python &> /dev/null && command -v pip &> /dev/null; then
    print_success "Python found ($(python --version))"
    PYTHON_CMD="python"
    PIP_CMD="pip"
else
    print_error "Python 3.8+ required. Download from: https://python.org/"
    exit 1
fi

# Setup Backend
print_info "Setting up backend (Spring Boot)..."
cd backend
if command -v mvn &> /dev/null; then
    print_info "Using Maven..."
    mvn clean compile -q
else
    print_info "Maven not found - using alternative..."
    # Create simple compile script for demo
    print_info "Backend will be compiled when started"
fi
cd ..

# Setup ML Service  
print_info "Setting up ML service (Python Flask)..."
cd ml-service
$PYTHON_CMD -m venv venv
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi
$PIP_CMD install -q --upgrade pip
$PIP_CMD install -q -r requirements.txt
deactivate
cd ..

# Setup Frontend
print_info "Setting up frontend (React.js)..."
cd frontend
npm install --silent
cd ..

# Create logs directory
mkdir -p logs

print_success "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Run: ./start-all.sh"
echo "2. Open: http://localhost:3000" 
echo "3. Login: admin / password"
echo ""
print_success "Ready to launch your AI recruitment platform!"
