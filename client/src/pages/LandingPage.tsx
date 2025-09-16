import React from 'react';
import { MessageCircle, Users, FileText, Zap } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: '700', 
            color: 'white', 
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            🚀 Slack Clone
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'rgba(255,255,255,0.9)', 
            maxWidth: '600px', 
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Connect your team with real-time messaging, channels, and direct messages. 
            Built with modern web technologies for seamless collaboration.
          </p>
        </header>

        {/* CTA Buttons */}
        <div style={{ textAlign: 'center', marginBottom: '100px' }}>
          <button 
            onClick={() => onNavigate('register')} 
            className="btn btn-primary btn-lg" 
            style={{ marginRight: '20px' }}
          >
            Get Started
          </button>
          <button 
            onClick={() => onNavigate('login')} 
            className="btn btn-outline btn-lg" 
            style={{ 
              backgroundColor: 'rgba(255,255,255,0.1)', 
              borderColor: 'white', 
              color: 'white' 
            }}
          >
            Sign In
          </button>
        </div>

        {/* Features */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '40px',
          marginBottom: '80px'
        }}>
          <div className="card" style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.95)' }}>
            <MessageCircle size={48} color="#4a90e2" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#2c3e50' }}>Real-time Messaging</h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>
              Send and receive messages instantly with WebSocket technology. 
              No page refreshes needed.
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.95)' }}>
            <Users size={48} color="#4a90e2" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#2c3e50' }}>Channels & Groups</h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>
              Organize conversations with public channels and private groups. 
              Perfect for team collaboration.
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.95)' }}>
            <FileText size={48} color="#4a90e2" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#2c3e50' }}>File Sharing</h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>
              Share files, images, and documents with your team. 
              Drag and drop support included.
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.95)' }}>
            <Zap size={48} color="#4a90e2" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#2c3e50' }}>Typing Indicators</h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>
              See when team members are typing. 
              Stay connected with real-time activity indicators.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.1)', padding: '40px', borderRadius: '16px' }}>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>Built with Modern Technology</h2>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            flexWrap: 'wrap', 
            gap: '20px',
            color: 'rgba(255,255,255,0.8)'
          }}>
            <span style={{ padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '20px' }}>
              React & TypeScript
            </span>
            <span style={{ padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '20px' }}>
              Node.js & Express
            </span>
            <span style={{ padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '20px' }}>
              Socket.io
            </span>
            <span style={{ padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '20px' }}>
              MongoDB
            </span>
            <span style={{ padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '20px' }}>
              JWT Authentication
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
