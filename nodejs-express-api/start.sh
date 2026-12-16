
#!/bin/bash

# Exit when a command fails
set -e

echo "======================================"
echo " Node.js Application Startup Automation"
echo "======================================"

# Step 1: Check Node.js
echo "[INFO] Checking Node.js installation..."

if ! command -v node >/dev/null 2>&1; then
    echo "[ERROR] Node.js is not installed!"
    exit 1
fi

echo "[INFO] Node.js version: $(node --version)"

# Step 2: Check npm
echo "[INFO] Checking npm installation..."

if ! command -v npm >/dev/null 2>&1; then
    echo "[ERROR] npm is not installed!"
    exit 1
fi

echo "[INFO] npm version: $(npm --version)"

# Step 3: Install dependencies
echo "[INFO] Installing application dependencies..."

npm install

echo "[SUCCESS] Dependencies installed successfully!"

# Step 4: Start application
echo "[INFO] Starting Node.js application..."

node index.js
