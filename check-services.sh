#!/bin/bash
echo "🔍 Comprehensive Service Check..."
echo ""

# Function to check if port is in use
check_port() {
    local port=$1
    local service=$2
    if netstat -an | grep ":$port.*LISTEN" > /dev/null 2>&1; then
        echo "✅ $service: Port $port is active"
        return 0
    else
        echo "❌ $service: Port $port is not active"
        return 1
    fi
}

# Check all services
check_port 8080 "Backend (Spring Boot)"
check_port 3000 "Frontend (React)"
check_port 5000 "ML Service (Flask)"

echo ""

# Test Backend API
echo "🧪 Testing Backend API..."
if curl -s http://localhost:8080/health > /dev/null 2>&1; then
    echo "✅ Backend API responding"
    curl -s http://localhost:8080 | head -3
else
    echo "⚠️  Backend API not yet ready (may need a moment)"
fi

echo ""
echo "🎯 Next Steps:"
echo "1. Wait 30 seconds for all services to fully start"
echo "2. Open: http://localhost:3000"
echo "3. Click on any demo account card to login"
echo "4. Explore your AI recruitment platform!"
