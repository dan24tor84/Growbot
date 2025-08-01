# 🚀 Grow Bot Deployment Guide

## Quick Start (Local Development)

1. **Clone and Setup**
   ```bash
   git clone https://github.com/dan24tor84/Growbot.git
   cd Growbot
   ```

2. **Add Your OpenAI API Key**
   Create `backend/.env.local`:
   ```
   OPENAI_API_KEY="your_openai_api_key_here"
   ```

3. **Install Dependencies**
   ```bash
   # Backend
   cd backend
   pip install -r requirements.txt
   
   # Frontend
   cd ../frontend
   yarn install
   ```

4. **Start Services**
   ```bash
   # Terminal 1 - Backend
   cd backend
   uvicorn server:app --reload --host 0.0.0.0 --port 8001
   
   # Terminal 2 - Frontend
   cd frontend
   yarn start
   ```

5. **Access the App**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8001

## Environment Setup

### Required Environment Variables

**backend/.env.local** (create this file):
```
OPENAI_API_KEY="sk-proj-your-actual-key-here"
```

**backend/.env** (already configured):
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="grow_bot_db"
OPENAI_API_KEY=""
```

### Getting OpenAI API Key

1. Go to https://platform.openai.com
2. Sign up or log in
3. Navigate to API Keys
4. Create new key
5. Add it to `backend/.env.local`

## Production Deployment

### Using Docker

1. **Build Images**
   ```bash
   # Backend
   docker build -t grow-bot-backend ./backend
   
   # Frontend
   docker build -t grow-bot-frontend ./frontend
   ```

2. **Run with Docker Compose**
   ```yaml
   version: '3.8'
   services:
     mongodb:
       image: mongo:7
       ports:
         - "27017:27017"
       volumes:
         - mongodb_data:/data/db
     
     backend:
       image: grow-bot-backend
       ports:
         - "8001:8001"
       environment:
         - MONGO_URL=mongodb://mongodb:27017
         - DB_NAME=grow_bot_db
         - OPENAI_API_KEY=${OPENAI_API_KEY}
       depends_on:
         - mongodb
     
     frontend:
       image: grow-bot-frontend
       ports:
         - "3000:3000"
       environment:
         - REACT_APP_BACKEND_URL=http://localhost:8001
       depends_on:
         - backend
   
   volumes:
     mongodb_data:
   ```

### Cloud Deployment Options

#### Vercel (Frontend) + Railway (Backend)

1. **Frontend on Vercel**
   ```bash
   vercel --prod
   ```
   Set environment variable: `REACT_APP_BACKEND_URL=your-backend-url`

2. **Backend on Railway**
   - Connect GitHub repo
   - Set environment variables:
     - `OPENAI_API_KEY`
     - `MONGO_URL` (use Railway MongoDB or Atlas)

#### Heroku

1. **Prepare for Heroku**
   ```bash
   # Create Procfile in root
   echo "web: cd backend && uvicorn server:app --host 0.0.0.0 --port \$PORT" > Procfile
   ```

2. **Deploy**
   ```bash
   heroku create grow-bot-app
   heroku config:set OPENAI_API_KEY="your-key"
   heroku config:set MONGO_URL="your-mongodb-url"
   git push heroku main
   ```

## Database Options

### Local MongoDB
```bash
# Install MongoDB locally
brew install mongodb-community  # macOS
# or use Docker
docker run -d -p 27017:27017 mongo:7
```

### MongoDB Atlas (Cloud)
1. Create account at https://cloud.mongodb.com
2. Create cluster
3. Get connection string
4. Update `MONGO_URL` in environment

### Alternative: Use SQLite (for simple deployments)
Modify backend to use SQLite instead of MongoDB for simpler deployments.

## Security Considerations

### Production Checklist

- [ ] Use environment variables for all secrets
- [ ] Enable CORS restrictions in production
- [ ] Use HTTPS for all endpoints
- [ ] Implement rate limiting
- [ ] Add authentication if needed
- [ ] Monitor API usage and costs
- [ ] Set up logging and error tracking

### OpenAI Usage Monitoring

Monitor your OpenAI API usage at https://platform.openai.com/usage to track costs.

## Troubleshooting

### Common Issues

1. **OpenAI API errors**
   - Check API key is valid
   - Ensure you have credits
   - Check rate limits

2. **MongoDB connection issues**
   - Verify MongoDB is running
   - Check connection string
   - Ensure database name is correct

3. **Frontend not loading**
   - Check backend is running on correct port
   - Verify REACT_APP_BACKEND_URL is set
   - Check for CORS issues

4. **File upload issues**
   - Ensure file size is under 10MB
   - Check file format (JPEG, PNG, WebP)
   - Verify server has enough storage

### Logs

Check logs for debugging:
```bash
# Backend logs
tail -f backend/logs/app.log

# Frontend logs
yarn start  # logs appear in terminal
```

## Performance Optimization

### Frontend
- Enable production build: `yarn build`
- Use CDN for static assets
- Implement image compression
- Add caching headers

### Backend
- Use Redis for caching
- Implement request queuing for AI calls
- Add database indexing
- Use connection pooling

### AI API Optimization
- Implement response caching
- Use smaller image sizes when possible
- Consider batch processing for multiple images
- Monitor and optimize prompts for better results

## Monitoring

Set up monitoring for:
- API response times
- OpenAI API usage and costs
- Database performance
- Error rates
- User engagement metrics

## Scaling

For high traffic:
- Use load balancers
- Implement horizontal scaling
- Add CDN for static assets
- Consider microservices architecture
- Use queue systems for AI processing