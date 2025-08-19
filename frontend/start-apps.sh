#!/bin/bash

echo "========================================"
echo "   KSM Grup - Starting Applications"
echo "========================================"
echo

echo "Installing dependencies..."
npm run install:all

echo
echo "Setting up environment files..."

if [ ! -f "apps/admin-portal/.env" ]; then
    cp "apps/admin-portal/env.example" "apps/admin-portal/.env"
    echo "Created admin-portal .env file"
fi

if [ ! -f "apps/employee-portal/.env" ]; then
    cp "apps/employee-portal/env.example" "apps/employee-portal/.env"
    echo "Created employee-portal .env file"
fi

echo
echo "Starting both applications..."
echo "Admin Portal will be available at: http://localhost:3000"
echo "Employee Portal will be available at: http://localhost:3001"
echo
echo "Press Ctrl+C to stop both applications"
echo

npm run dev:all
