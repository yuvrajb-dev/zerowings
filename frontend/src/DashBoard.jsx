import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './DashBoard.css';

// Paste Google Maps API Key   
const GOOGLE_MAPS_API_KEY = null;
// Connect to the Backend WebSocket Server as for now currently running on port 3001
const WEBSOCKET_URL = "ws://localhost:3001";

const DashBoard = () => {
  // Telemetry & System States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const [telemetry, setTelemetry] = useState({
    gps: { lat: 0, lng: 0, alt_m: 0 },
    battery: 0,
    speed_ms: 0,
    flight_mode: 'UNKNOWN',
  });

  const [systemInfo, setSystemInfo] = useState({
    delay_ms: 0,
    captureTime: null,
    signal_strength: 0,
  });

  const [wsConnected, setWsConnected] = useState(false);

  const [anomaly, setAnomaly] = useState({
    detected: false,
    count: 0,
    bbox: { x: 0, y: 0, w: 0, h: 0 },
    confidence: 0,
    type: 'None'
  });

  const [webRtcUrl, setWebRtcUrl] = useState("https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4");

  const [logs, setLogs] = useState([
    { time: new Date().toLocaleTimeString(), type: 'info', msg: 'System initialized. Awaiting WebRTC stream...' },
    { time: new Date().toLocaleTimeString(), type: 'warn', msg: `Connecting to socket: ${WEBSOCKET_URL}` }
  ]);

  const logEndRef = useRef(null);
  const gpsTrackRef = useRef(null);

  // Connect to Express Backend WebSocket to receive merged Telemetry
  useEffect(() => {
    let ws = new WebSocket(WEBSOCKET_URL);

    ws.onopen = () => {
      setWsConnected(true);
      addLog('success', 'WebSocket Connected to Core Backend.');
    };

    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === 'STATE_UPDATE') {
          const { state, logEvent } = payload;
          setSystemInfo(state.systemInfo);
          setTelemetry(state.telemetry);
          setAnomaly(state.anomaly);
          setWebRtcUrl(state.webrtc_url);

          if (logEvent) {
            addLog(logEvent.type, logEvent.msg);
          }
        }
      } catch (err) {
        console.error("Failed to parse WebSocket payload", err);
      }
    };

    ws.onclose = () => {
      setWsConnected(false);
      addLog('warn', 'WebSocket connection closed. Backend offline.');
    };

    ws.onerror = (error) => {
      console.error("WebSocket Error:", error);
    };

    // Cleanup on unmount
    return () => {
      if (ws.readyState === 1) {
        ws.close();
      }
    };
  }, []);

  const addLog = (type, msg) => {
    setLogs(prev => [...prev.slice(-49), { time: new Date().toLocaleTimeString(), type, msg }]);
  };

  const formatCoord = (val) => val.toFixed(6);

  return (
    <div className="dashboard-container">
      {/* 1. Navbar */}
      <header className="dashboard-navbar">
        <div className="nav-left">
          <div className="nav-brand">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="LOGO" />  {/* "Zerowings Aerospace LOGO" */}
            </svg>
            Zerowings Aerospace
          </div>
          <nav className={`dashboard-nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="dash-nav-link" onClick={() => setIsMobileMenuOpen(false)}>HOME</Link>
            <Link to="/aboutus" className="dash-nav-link" onClick={() => setIsMobileMenuOpen(false)}>ABOUT US</Link>
            <Link to="/products" className="dash-nav-link" onClick={() => setIsMobileMenuOpen(false)}>PRODUCTS</Link>
          </nav>
        </div>
        
        <div className="nav-right">
          <div className="nav-status">
            <div className={`status-dot ${wsConnected ? '' : 'offline'}`}></div>
            <span>{wsConnected ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'}</span>
          </div>
          
          <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="dashboard-content">

        {/* Left/Center Area: Video & Logs */}
        <div className="main-feed-area">

          {/* WebRTC Video Container */}
          <div className="video-container">
            {anomaly.detected && (
              <div className="anomaly-bar">
                [ ANOMALY : {anomaly.count} DETECTED ]
              </div>
            )}

            {webRtcUrl ? (
              <video
                className="feed-video"
                autoPlay
                loop
                muted
                playsInline
                src={webRtcUrl}
              />
            ) : (
              <div className="video-placeholder" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', backgroundColor: '#111', color: '#555', border: '1px dashed #333' }}>
                <svg width="88" height="88" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '10px' }}>
                  <path d="M23 7l-7 5 7 5V7z" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
                <p>Awaiting WebRTC Stream...</p>
              </div>
            )}


          </div>

          {/* Footer: System Logs */}
          <div className="system-log-footer">
            {logs.map((log, idx) => (
              <p key={idx}>
                <span className="log-time">[{log.time}]</span>
                <span className={`log-${log.type}`}>{log.msg}</span>
              </p>
            ))}
            <div ref={logEndRef} />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="right-sidebar">

          {/* Widget: System Time & Latency */}
          <div className="sidebar-widget">
            <div className="widget-header">System Health</div>
            <div className="data-row">
              <span className="data-label">Capture Time</span>
              <span className="data-value">
                {systemInfo.captureTime ? new Date(systemInfo.captureTime).toLocaleTimeString() : '00:00:00'}
              </span>
            </div>
            <div className="data-row">
              <span className="data-label">Video Latency</span>
              <span className={`data-value ${systemInfo.delay_ms > 100 ? 'warning' : 'highlight'}`}>
                {systemInfo.delay_ms} ms
              </span>
            </div>
            <div className="data-row">
              <span className="data-label">Signal Strength</span>
              <span className={`data-value ${systemInfo.signal_strength < 40 ? 'warning' : 'highlight'}`}>
                {systemInfo.signal_strength}%
              </span>
            </div>
            <div className="data-row">
              <span className="data-label">Number of Anomaly</span>
              <span className={`data-value ${anomaly.count > 0 ? 'warning' : 'highlight'}`}>{anomaly.count}</span>
            </div>
            <div className="data-row">
              <span className="data-label">Anomaly Type</span>
              <span className={`data-value ${anomaly.type !== 'None' ? 'warning' : 'highlight'}`}>{anomaly.type}</span>
            </div>
          </div>

          {/* Widget: Live Telemetry */}
          <div className="sidebar-widget">
            <div className="widget-header">Live Telemetry</div>
            <div className="telemetry-grid">
              <div className="telemetry-item">
                <label>Latitude</label>
                <span>{formatCoord(telemetry.gps.lat)}</span>
              </div>
              <div className="telemetry-item">
                <label>Longitude</label>
                <span>{formatCoord(telemetry.gps.lng)}</span>
              </div>
              <div className="telemetry-item">
                <label>Altitude</label>
                <span>{telemetry.gps.alt_m.toFixed(1)} m</span>
              </div>
              <div className="telemetry-item">
                <label>Speed</label>
                <span>{telemetry.speed_ms.toFixed(1)} m/s</span>
              </div>
              <div className="telemetry-item">
                <label>Battery</label>
                <span className={telemetry.battery < 20 ? 'warning' : ''}>
                  {telemetry.battery.toFixed(1)}%
                </span>
              </div>
              <div className="telemetry-item">
                <label>Flight Mode</label>
                <span style={{ color: '#4ade80' }}>{telemetry.flight_mode}</span>
              </div>
            </div>
          </div>

          <div className="sidebar-widget map-widget" ref={gpsTrackRef}>
            <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>GPS Track</span>
              <div className={`status-dot ${wsConnected ? '' : 'offline'}`} title={wsConnected ? 'GPS Online' : 'GPS Offline'}></div>
            </div>
            <div className="map-container">
              {GOOGLE_MAPS_API_KEY ? (
                <>
                  <iframe
                    className="map-iframe"
                    title="drone-map"
                    src={`https://www.google.com/maps/embed/v1/view?key=${GOOGLE_MAPS_API_KEY}&center=${telemetry.gps.lat},${telemetry.gps.lng}&zoom=15&maptype=satellite`}
                  />
                  <div className="drone-pin"></div>
                </>
              ) : (
                <div className="map-placeholder-simple">
                  <div className="map-icon-simple">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="placeholder-text">
                    <h3>GPS OFFLINE</h3>
                    <p>System requires Internet Connection to show Live GPS Track</p>
                    <div className="coord-display-simple">
                      <span>LAT: {formatCoord(telemetry.gps.lat)}</span>
                      <span>LNG: {formatCoord(telemetry.gps.lng)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashBoard;
