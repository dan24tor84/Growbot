import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Alert, AlertDescription } from './components/ui/alert';
import { 
  Upload, 
  Camera, 
  Leaf, 
  Droplets, 
  Bug, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Microscope,
  Thermometer,
  Shield,
  Zap
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Cannabis-themed colors
const theme = {
  primary: '#2D5016', // Deep forest green
  secondary: '#4A7C59', // Cannabis green  
  accent: '#7FB069', // Light green
  warning: '#F4A261', // Amber
  danger: '#E76F51', // Rust red
  success: '#7FB069', // Green
  dark: '#1A1A1A', // Almost black
  light: '#F8F9FA' // Off white
};

function App() {
  const [currentView, setCurrentView] = useState('upload');
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scanHistory, setScanHistory] = useState([]);
  const [userId] = useState('grower_' + Math.random().toString(36).substr(2, 9));
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchScanHistory();
  }, []);

  const fetchScanHistory = async () => {
    try {
      const response = await fetch(`${API}/history/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setScanHistory(data.scans || []);
      }
    } catch (error) {
      console.error('Failed to fetch scan history:', error);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedFile) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('user_id', userId);

      const response = await fetch(`${API}/analyze-image`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Analysis failed');
      }

      const result = await response.json();
      setAnalysisResult(result);
      setCurrentView('results');
      fetchScanHistory(); // Refresh history
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Analysis failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const startNewScan = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
    setCurrentView('upload');
  };

  const getConditionColor = (condition) => {
    const healthyConditions = ['healthy'];
    const warningConditions = ['nitrogen_deficiency', 'phosphorus_deficiency', 'potassium_deficiency', 'overwatering', 'underwatering'];
    const dangerConditions = ['spider_mites', 'aphids', 'powdery_mildew', 'botrytis', 'bud_rot'];
    
    if (healthyConditions.includes(condition)) return theme.success;
    if (warningConditions.includes(condition)) return theme.warning;
    if (dangerConditions.includes(condition)) return theme.danger;
    return theme.secondary;
  };

  const getHealthScoreColor = (score) => {
    if (score >= 80) return theme.success;
    if (score >= 60) return theme.warning;
    return theme.danger;
  };

  const formatConditionName = (condition) => {
    return condition.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getGrowthStageIcon = (stage) => {
    switch(stage) {
      case 'seedling': return <Leaf className="w-4 h-4" />;
      case 'vegetative': return <TrendingUp className="w-4 h-4" />;
      case 'early_flower': return <Leaf className="w-4 h-4" />;
      case 'late_flower': return <Leaf className="w-4 h-4" />;
      case 'harvest_ready': return <CheckCircle className="w-4 h-4" />;
      default: return <Leaf className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-green-800/30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-400 to-green-600 p-3 rounded-xl shadow-lg">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Grow Bot</h1>
                <p className="text-green-300 text-sm">AI Cannabis Plant Health Analysis</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button 
                variant="ghost" 
                onClick={() => setCurrentView('upload')}
                className="text-green-300 hover:text-white hover:bg-green-800/30"
              >
                <Camera className="w-4 h-4 mr-2" />
                New Scan
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setCurrentView('history')}
                className="text-green-300 hover:text-white hover:bg-green-800/30"
              >
                <Clock className="w-4 h-4 mr-2" />
                History
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'upload' && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-white mb-2">
                  Analyze Your Cannabis Plant
                </CardTitle>
                <p className="text-green-300">
                  Upload a photo for AI-powered health analysis
                </p>
              </CardHeader>
              <CardContent className="p-8">
                {!selectedFile ? (
                  <div
                    className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 cursor-pointer
                      ${dragActive 
                        ? 'border-green-400 bg-green-400/10' 
                        : 'border-green-600/50 bg-green-900/20 hover:border-green-500 hover:bg-green-900/30'
                      }`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="w-16 h-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Upload Plant Photo
                    </h3>
                    <p className="text-green-300 mb-4">
                      Drag and drop your image here, or click to browse
                    </p>
                    <p className="text-sm text-green-400">
                      Supports JPEG, PNG, WebP (max 10MB)
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="relative inline-block mb-6">
                      <img
                        src={URL.createObjectURL(selectedFile)}
                        alt="Selected plant"
                        className="max-w-full max-h-64 rounded-lg shadow-lg border border-green-600/30"
                      />
                    </div>
                    <div className="flex justify-center space-x-4">
                      <Button
                        onClick={analyzeImage}
                        disabled={loading}
                        className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8"
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Microscope className="w-4 h-4 mr-2" />
                            Analyze Plant
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setSelectedFile(null)}
                        className="border-green-600 text-green-300 hover:bg-green-800/30"
                      >
                        Choose Different Image
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {currentView === 'results' && analysisResult && (
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Results Header */}
            <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-white mb-2">
                      Plant Analysis Complete
                    </CardTitle>
                    <p className="text-green-300">
                      Analysis completed in {analysisResult.processing_time.toFixed(2)}s
                    </p>
                  </div>
                  <Button 
                    onClick={startNewScan}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    New Scan
                  </Button>
                </div>
              </CardHeader>
            </Card>

            {/* Main Results Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Primary Analysis */}
              <div className="lg:col-span-2 space-y-6">
                {/* Health Overview */}
                <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-green-400" />
                      Health Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Primary Condition */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-green-300">Primary Condition</span>
                          <Badge 
                            className="px-3 py-1"
                            style={{ 
                              backgroundColor: getConditionColor(analysisResult.primary_condition) + '20',
                              color: getConditionColor(analysisResult.primary_condition),
                              border: `1px solid ${getConditionColor(analysisResult.primary_condition)}30`
                            }}
                          >
                            {formatConditionName(analysisResult.primary_condition)}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-green-400">Confidence:</span>
                          <Progress 
                            value={analysisResult.confidence * 100} 
                            className="flex-1 h-2"
                          />
                          <span className="text-white font-medium">
                            {Math.round(analysisResult.confidence * 100)}%
                          </span>
                        </div>
                      </div>

                      {/* Health Score */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-green-300">Health Score</span>
                          <span 
                            className="font-bold text-2xl"
                            style={{ color: getHealthScoreColor(analysisResult.health_score) }}
                          >
                            {Math.round(analysisResult.health_score)}/100
                          </span>
                        </div>
                        <Progress 
                          value={analysisResult.health_score} 
                          className="h-3"
                          style={{
                            backgroundColor: `${getHealthScoreColor(analysisResult.health_score)}20`
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Analysis */}
                <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Detailed Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="conditions" className="w-full">
                      <TabsList className="grid w-full grid-cols-3 bg-green-900/30">
                        <TabsTrigger value="conditions" className="text-green-300 data-[state=active]:text-white">
                          Conditions
                        </TabsTrigger>
                        <TabsTrigger value="stage" className="text-green-300 data-[state=active]:text-white">
                          Growth Stage
                        </TabsTrigger>
                        <TabsTrigger value="care" className="text-green-300 data-[state=active]:text-white">
                          Care Needs
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="conditions" className="space-y-4">
                        {/* Mold Detection */}
                        <div className="flex items-center justify-between p-3 bg-green-900/20 rounded-lg border border-green-800/30">
                          <div className="flex items-center space-x-3">
                            <Bug className="w-5 h-5 text-green-400" />
                            <span className="text-white">Mold Detection</span>
                          </div>
                          <Badge variant={analysisResult.mold_detected ? "destructive" : "secondary"}>
                            {analysisResult.mold_detected ? "Detected" : "Clear"}
                          </Badge>
                        </div>

                        {/* Pest Detection */}
                        <div className="flex items-center justify-between p-3 bg-green-900/20 rounded-lg border border-green-800/30">
                          <div className="flex items-center space-x-3">
                            <Bug className="w-5 h-5 text-green-400" />
                            <span className="text-white">Pest Detection</span>
                          </div>
                          <Badge variant={analysisResult.pest_detected ? "destructive" : "secondary"}>
                            {analysisResult.pest_detected ? "Detected" : "Clear"}
                          </Badge>
                        </div>

                        {/* Nutrient Deficiencies */}
                        {analysisResult.nutrient_deficiencies && analysisResult.nutrient_deficiencies.length > 0 && (
                          <div className="p-3 bg-yellow-900/20 rounded-lg border border-yellow-600/30">
                            <div className="flex items-center space-x-2 mb-2">
                              <Zap className="w-5 h-5 text-yellow-400" />
                              <span className="text-white font-medium">Nutrient Deficiencies</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {analysisResult.nutrient_deficiencies.map((nutrient, index) => (
                                <Badge key={index} variant="outline" className="border-yellow-600 text-yellow-300">
                                  {formatConditionName(nutrient)}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </TabsContent>
                      
                      <TabsContent value="stage" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800/30">
                            <div className="flex items-center space-x-2 mb-2">
                              {getGrowthStageIcon(analysisResult.growth_stage)}
                              <span className="text-green-300 text-sm">Growth Stage</span>
                            </div>
                            <span className="text-white font-medium">
                              {formatConditionName(analysisResult.growth_stage)}
                            </span>
                          </div>
                          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800/30">
                            <div className="flex items-center space-x-2 mb-2">
                              <Clock className="w-4 h-4 text-green-400" />
                              <span className="text-green-300 text-sm">Harvest Status</span>
                            </div>
                            <span className="text-white font-medium">
                              {formatConditionName(analysisResult.harvest_readiness)}
                            </span>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="care" className="space-y-4">
                        <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800/30">
                          <div className="flex items-center space-x-2 mb-2">
                            <Droplets className="w-4 h-4 text-blue-400" />
                            <span className="text-blue-300 text-sm">Watering Needs</span>
                          </div>
                          <span className="text-white font-medium">
                            {formatConditionName(analysisResult.watering_needs)}
                          </span>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>

              {/* Recommendations Sidebar */}
              <div className="space-y-6">
                {/* Urgent Actions */}
                {analysisResult.urgent_action_required && (
                  <Alert className="bg-red-900/20 border-red-600/30">
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                    <AlertDescription className="text-red-300">
                      Urgent action required! Check recommendations below.
                    </AlertDescription>
                  </Alert>
                )}

                {/* AI Recommendations */}
                <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Leaf className="w-5 h-5 mr-2 text-green-400" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {analysisResult.recommendations.map((recommendation, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-green-300 text-sm">{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Analysis Metrics */}
                <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Analysis Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-green-300 text-sm">Image Quality</span>
                      <span className="text-white font-medium">
                        {Math.round(analysisResult.image_quality_score)}/100
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-green-300 text-sm">Processing Time</span>
                      <span className="text-white font-medium">
                        {analysisResult.processing_time.toFixed(2)}s
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-green-300 text-sm">Analysis ID</span>
                      <span className="text-white font-mono text-xs">
                        {analysisResult.analysis_id.substring(0, 8)}...
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {currentView === 'history' && (
          <div className="max-w-4xl mx-auto">
            <Card className="bg-black/40 border-green-800/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Scan History</CardTitle>
                <p className="text-green-300">Your previous plant health analyses</p>
              </CardHeader>
              <CardContent>
                {scanHistory.length > 0 ? (
                  <div className="space-y-4">
                    {scanHistory.map((scan, index) => (
                      <div key={scan.analysis_id} className="p-4 bg-green-900/20 rounded-lg border border-green-800/30">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <Badge 
                              style={{ 
                                backgroundColor: getConditionColor(scan.primary_condition) + '20',
                                color: getConditionColor(scan.primary_condition),
                                border: `1px solid ${getConditionColor(scan.primary_condition)}30`
                              }}
                            >
                              {formatConditionName(scan.primary_condition)}
                            </Badge>
                            <span className="text-white font-medium">
                              Health: {Math.round(scan.health_score)}/100
                            </span>
                          </div>
                          <span className="text-green-400 text-sm">
                            {new Date(scan.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-green-300 text-sm">
                          Confidence: {Math.round(scan.confidence * 100)}% • 
                          Stage: {formatConditionName(scan.growth_stage)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Leaf className="w-16 h-16 text-green-400/50 mx-auto mb-4" />
                    <p className="text-green-300">No scans yet. Upload your first plant photo!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;