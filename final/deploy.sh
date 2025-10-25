#!/bin/bash

# WaifuBot Admin Management System - Heroku Deployment Script
# This script will help you deploy the application to Heroku

echo "🎭 WaifuBot Admin Management System - Heroku Deployment Script"
echo "=============================================================="

# Check if Heroku CLI is installed
if ! command -v heroku &> /dev/null; then
    echo "❌ Heroku CLI is not installed. Please install it first:"
    echo "   https://devcenter.heroku.com/articles/heroku-cli"
    exit 1
fi

# Check if Git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install it first:"
    echo "   https://git-scm.com/downloads"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first:"
    echo "   https://nodejs.org/"
    exit 1
fi

# Function to check if user is logged in to Heroku
check_heroku_login() {
    if ! heroku auth:whoami &> /dev/null; then
        echo "🔐 You are not logged in to Heroku. Please login first:"
        heroku login
    else
        echo "✅ Already logged in to Heroku as: $(heroku auth:whoami)"
    fi
}

# Function to create Heroku app
create_heroku_app() {
    echo ""
    echo "📱 Creating Heroku App..."
    echo "========================"
    
    read -p "Enter your desired app name (or press Enter for random name): " APP_NAME
    
    if [ -z "$APP_NAME" ]; then
        echo "Creating app with random name..."
        heroku create
        APP_NAME=$(heroku apps:info --json | grep -o '"name":"[^"]*"' | cut -d'"' -f4)
    else
        echo "Creating app with name: $APP_NAME"
        heroku create $APP_NAME
    fi
    
    echo "✅ Heroku app created: $APP_NAME"
    echo "🌐 Your app will be available at: https://$APP_NAME.herokuapp.com"
}

# Function to set environment variables
setup_environment() {
    echo ""
    echo "🔧 Setting up Environment Variables..."
    echo "======================================"
    
    # MongoDB Configuration
    echo "Setting MongoDB configuration..."
    heroku config:set MONGO_URL="mongodb+srv://livefree09:livefree09@livefree09.469ikj1.mongodb.net/?retryWrites=true&w=majority&appName=livefree09"
    heroku config:set MONGO_DB_NAME="Waifu_Chan_bot"
    
    # JWT Secret (generate a random one)
    JWT_SECRET=$(openssl rand -base64 32)
    heroku config:set JWT_SECRET="$JWT_SECRET"
    
    # Admin Credentials
    echo ""
    echo "👤 Setting up Admin Credentials..."
    read -p "Enter admin username (default: admin): " ADMIN_USER
    ADMIN_USER=${ADMIN_USER:-admin}
    read -s -p "Enter admin password (default: admin123): " ADMIN_PASS
    ADMIN_PASS=${ADMIN_PASS:-admin123}
    echo ""
    
    heroku config:set ADMIN_USERNAME="$ADMIN_USER"
    heroku config:set ADMIN_PASSWORD="$ADMIN_PASS"
    
    # Owner Credentials
    echo ""
    echo "👑 Setting up Owner Credentials..."
    read -p "Enter owner username (default: owner): " OWNER_USER
    OWNER_USER=${OWNER_USER:-owner}
    read -s -p "Enter owner password (default: owner123): " OWNER_PASS
    OWNER_PASS=${OWNER_PASS:-owner123}
    echo ""
    
    heroku config:set OWNER_USERNAME="$OWNER_USER"
    heroku config:set OWNER_PASSWORD="$OWNER_PASS"
    
    # MongoDB Access Keys
    echo ""
    echo "🗄️ Setting up MongoDB Access Keys..."
    read -p "Enter admin MongoDB access key: " ADMIN_MONGO_KEY
    read -p "Enter owner system access token: " OWNER_TOKEN
    
    heroku config:set ADMIN_MONGO_KEY="$ADMIN_MONGO_KEY"
    heroku config:set OWNER_SYSTEM_TOKEN="$OWNER_TOKEN"
    
    echo "✅ Environment variables set successfully!"
}

# Function to deploy to Heroku
deploy_to_heroku() {
    echo ""
    echo "🚀 Deploying to Heroku..."
    echo "======================="
    
    # Add Heroku remote if not exists
    if ! git remote | grep -q heroku; then
        heroku git:remote -a $APP_NAME
    fi
    
    # Check if we're on main branch, if not create it
    CURRENT_BRANCH=$(git branch --show-current)
    if [ "$CURRENT_BRANCH" != "main" ] && [ "$CURRENT_BRANCH" != "master" ]; then
        echo "Creating main branch..."
        git checkout -b main
    fi
    
    # Deploy to Heroku
    echo "Pushing to Heroku..."
    git push heroku main
    
    echo "✅ Deployment completed!"
}

# Function to open the app
open_app() {
    echo ""
    echo "🌐 Opening your deployed app..."
    heroku open
}

# Function to show logs
show_logs() {
    echo ""
    echo "📋 Showing recent logs..."
    heroku logs --tail
}

# Function to show app info
show_app_info() {
    echo ""
    echo "📱 App Information:"
    echo "=================="
    heroku apps:info
    echo ""
    echo "🔧 Environment Variables:"
    heroku config
}

# Main menu
main_menu() {
    echo ""
    echo "What would you like to do?"
    echo "1. Full deployment (Create app + Setup + Deploy)"
    echo "2. Create Heroku app only"
    echo "3. Setup environment variables only"
    echo "4. Deploy only (existing app)"
    echo "5. Show app information"
    echo "6. Show logs"
    echo "7. Open app in browser"
    echo "8. Exit"
    echo ""
    
    read -p "Enter your choice (1-8): " CHOICE
    
    case $CHOICE in
        1)
            check_heroku_login
            create_heroku_app
            setup_environment
            deploy_to_heroku
            show_app_info
            echo ""
            echo "🎉 Deployment complete! Your WaifuBot Admin system is now live!"
            echo "🌐 URL: https://$APP_NAME.herokuapp.com"
            ;;
        2)
            check_heroku_login
            create_heroku_app
            ;;
        3)
            check_heroku_login
            setup_environment
            ;;
        4)
            check_heroku_login
            deploy_to_heroku
            ;;
        5)
            show_app_info
            ;;
        6)
            show_logs
            ;;
        7)
            open_app
            ;;
        8)
            echo "👋 Goodbye!"
            exit 0
            ;;
        *)
            echo "❌ Invalid choice. Please try again."
            main_menu
            ;;
    esac
}

# Function to check and install dependencies
check_dependencies() {
    echo ""
    echo "🔍 Checking dependencies..."
    echo "=========================="
    
    # Check if package.json exists
    if [ ! -f "package.json" ]; then
        echo "❌ package.json not found!"
        exit 1
    fi
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing Node.js dependencies..."
        npm install
        if [ $? -eq 0 ]; then
            echo "✅ Dependencies installed successfully!"
        else
            echo "❌ Failed to install dependencies!"
            exit 1
        fi
    else
        echo "✅ Dependencies already installed!"
    fi
}

# Function to test locally
test_locally() {
    echo ""
    echo "🧪 Testing locally..."
    echo "===================="
    
    # Check if dependencies are installed
    check_dependencies
    
    echo "Starting local server..."
    echo "🌐 Your app will be available at: http://localhost:3000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    
    npm run dev
}

# Function to show help
show_help() {
    echo ""
    echo "📖 WaifuBot Admin Deployment Help"
    echo "=================================="
    echo ""
    echo "Usage: ./deploy.sh [OPTIONS]"
    echo ""
    echo "Options:"
    echo "  --full-deploy     Full deployment (create app + setup + deploy)"
    echo "  --create-app      Create Heroku app only"
    echo "  --setup-env       Setup environment variables only"
    echo "  --deploy-only     Deploy only (existing app)"
    echo "  --test-local      Test locally"
    echo "  --show-logs       Show logs"
    echo "  --show-info       Show app information"
    echo "  --help            Show this help message"
    echo ""
    echo "Examples:"
    echo "  ./deploy.sh --full-deploy"
    echo "  ./deploy.sh --test-local"
    echo "  ./deploy.sh --deploy-only"
    echo ""
}

# Parse command line arguments
case "$1" in
    --full-deploy)
        check_heroku_login
        create_heroku_app
        setup_environment
        deploy_to_heroku
        show_app_info
        echo ""
        echo "🎉 Deployment complete! Your WaifuBot Admin system is now live!"
        echo "🌐 URL: https://$APP_NAME.herokuapp.com"
        ;;
    --create-app)
        check_heroku_login
        create_heroku_app
        ;;
    --setup-env)
        check_heroku_login
        setup_environment
        ;;
    --deploy-only)
        check_heroku_login
        deploy_to_heroku
        ;;
    --test-local)
        test_locally
        ;;
    --show-logs)
        show_logs
        ;;
    --show-info)
        show_app_info
        ;;
    --help)
        show_help
        ;;
    "")
        # No arguments provided, show main menu
        main_menu
        ;;
    *)
        echo "❌ Unknown option: $1"
        show_help
        exit 1
        ;;
esac

echo ""
echo "✨ Thank you for using WaifuBot Admin Management System!"