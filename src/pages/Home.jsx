import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const menu = [
    { id: 'chat', title: 'Private Chat', icon: '💬', color: '#8B5CF6', sub: 'Ask anything' },
    { id: 'decide', title: 'My Journey', icon: '✨', color: '#EC4899', sub: 'Next steps' },
    { id: 'myths', title: 'The Truth', icon: '💡', color: '#F59E0B', sub: 'Fact vs. Fiction' },
    { id: 'help', title: 'Support', icon: '💜', color: '#10B981', sub: 'Find help' }
  ];

  return (
    <div className="page" style={{ 
      // 🎨 The New Purple & Pink Gradient
      background: 'linear-gradient(135deg, #FDFCFD 0%, #FAE8FF 40%, #F5F3FF 70%, #FDF2F8 100%)',
      minHeight: '100vh',
      padding: '0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Floating Background Glows */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '300px',
        height: '300px',
        background: 'rgba(236, 72, 153, 0.1)', // Pink Glow
        borderRadius: '50%',
        filter: 'blur(60px)',
        zIndex: 0
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '-10%',
        width: '250px',
        height: '250px',
        background: 'rgba(139, 92, 246, 0.1)', // Purple Glow
        borderRadius: '50%',
        filter: 'blur(50px)',
        zIndex: 0
      }}></div>

      {/* The Purple Badge Header */}
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px 20px 30px',
        zIndex: 1,
        position: 'relative'
      }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #8B5CF6 0%, #D946EF 100%)', // Purple to Pink Gradient Badge
          padding: '14px 45px',
          borderRadius: '24px',
          boxShadow: '0 12px 30px rgba(139, 92, 246, 0.35)',
          textAlign: 'center'
        }}>
          <h1 style={{ 
            color: 'white', 
            fontSize: '28px', 
            margin: 0, 
            fontWeight: '900', 
            letterSpacing: '3px',
            textShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            SHE DECIDES
          </h1>
        </div>
        <p style={{ 
          color: '#701A75', // Deep Plum for readability
          fontSize: '13px', 
          marginTop: '15px',
          fontWeight: '700',
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          opacity: 0.7
        }}>
          Safe • Private • Personal
        </p>
      </div>

      {/* Grid Layout */}
      <div style={{ 
        padding: '0 20px',
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '16px',
        position: 'relative',
        zIndex: 1
      }}>
        {menu.map(item => (
          <div 
            key={item.id} 
            className="card" 
            onClick={() => navigate(`/${item.id}`)} 
            style={{ 
              height: '135px',
              display: 'flex', 
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '28px',
              background: 'rgba(255, 255, 255, 0.7)', // Frosted glass
              backdropFilter: 'blur(12px)',
              boxShadow: '0 10px 25px rgba(139, 92, 246, 0.08)',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{ 
              fontSize: '32px', 
              marginBottom: '10px',
              color: item.color,
              filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
            }}>
              {item.icon}
            </div>
            <span style={{ fontWeight: '800', fontSize: '15px', color: '#4A044E' }}>{item.title}</span>
            <span style={{ fontSize: '11px', color: '#701A75', marginTop: '2px', fontWeight: '500' }}>{item.sub}</span>
          </div>
        ))}
      </div>

      {/* Floating Sparkle Footer */}
      <div style={{ textAlign: 'center', marginTop: '40px', padding: '20px' }}>
        <p style={{ fontSize: '12px', color: '#D946EF', fontWeight: 'bold', letterSpacing: '2px' }}>
          💢 YOUR CHOICE 💢
        </p>
      </div>
    </div>
  );
}
