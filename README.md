# 🌿 Grow Bot - AI Cannabis Plant Health Analysis

An AI-powered web application that helps cannabis growers diagnose their plant's health from photos using real AI analysis.

## Features

- **Real AI Analysis**: Uses OpenAI Vision API for genuine plant health assessment
- **Cannabis-Specific Detection**:
  - Mold presence (powdery mildew, botrytis, bud rot)
  - Pest infestation (spider mites, aphids, thrips, whiteflies)
  - Nutrient deficiencies (N, P, K, calcium, magnesium)
  - Growth stage identification (seedling, vegetative, flowering, harvest-ready)
  - Watering needs assessment
  - Harvest readiness evaluation
- **Confidence Scores**: All results include confidence ratings
- **Actionable Recommendations**: AI-generated care instructions
- **Scan History**: Track plant health over time
- **Mobile Responsive**: Works on all devices
- **Cannabis-Themed UI**: Dark mode with professional design

## Tech Stack

- **Frontend**: React, Tailwind CSS, shadcn/ui components
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **AI**: OpenAI GPT-4 Vision API
- **Image Processing**: PIL/Pillow

## Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- MongoDB
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dan24tor84/Growbot.git
   cd Growbot
   ```

2. **Backend Setup**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env and add your OpenAI API key
   pip install -r requirements.txt
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   yarn install
   ```

4. **Environment Configuration**
   
   Edit `backend/.env`:
   ```
   MONGO_URL="mongodb://localhost:27017"
   DB_NAME="grow_bot_db"
   OPENAI_API_KEY="your_actual_openai_api_key_here"
   ```

### Running the Application

1. **Start MongoDB** (make sure MongoDB is running on your system)

2. **Start Backend**
   ```bash
   cd backend
   uvicorn server:app --reload --host 0.0.0.0 --port 8001
   ```

3. **Start Frontend**
   ```bash
   cd frontend
   yarn start
   ```

4. **Access the app** at `http://localhost:3000`

## API Endpoints

- `POST /api/analyze-image` - Analyze plant photo
- `GET /api/history/{user_id}` - Get scan history
- `GET /api/recommendations/{analysis_id}` - Get detailed recommendations
- `GET /api/conditions` - List detectable conditions
- `GET /api/health` - API health check

## Usage

1. **Upload Photo**: Drag & drop or select a cannabis plant photo
2. **AI Analysis**: The system analyzes the image using OpenAI Vision API
3. **View Results**: Get comprehensive health assessment with:
   - Primary condition detected
   - Confidence score
   - Health rating (0-100)
   - Growth stage
   - Watering needs
   - Harvest readiness
   - Specific recommendations
4. **Track History**: View previous scans and plant health progression

## Detectable Conditions

**Nutrients**: Nitrogen, Phosphorus, Potassium, Calcium, Magnesium deficiencies
**Pests**: Spider mites, Aphids, Thrips, Whiteflies
**Diseases**: Powdery mildew, Botrytis, Bud rot, Root rot
**Environmental**: Overwatering, Underwatering, Heat stress, Light burn
**Growth Stages**: Seedling, Vegetative, Early flower, Late flower, Harvest-ready

## Security

- Environment variables are used for sensitive data
- OpenAI API key is stored in `.env` file (not committed to git)
- File uploads are validated for type and size
- MongoDB connection uses local instance by default

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source. Feel free to use and modify for your cannabis growing needs.

## Disclaimer

This tool is for educational and legal cannabis cultivation purposes only. Ensure you comply with local laws and regulations regarding cannabis cultivation.

---

## Original Template Info

Emergent Python + React + Mongo Template
