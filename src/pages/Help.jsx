import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Help() {
  const navigate = useNavigate();
  const purple = '#8B5CF6';

  const cardStyle = {
    background: 'white',
    padding: '20px',
    borderRadius: '16px',
    marginBottom: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    borderLeft: `6px solid ${purple}`
  };

  return (
    <div className="page" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', color: '#1f2937' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ background: 'none', border: 'none', color: purple, cursor: 'pointer', marginBottom: '20px', display: 'block' }}
        >
        </button>
        <h1 style={{ color: purple, fontSize: '28px', marginBottom: '10px' }}>💜 HELP & SERVICES</h1>
        <p style={{ fontWeight: '600', fontSize: '18px', marginBottom: '8px' }}>You are not alone. Real help is available.</p>
        <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '16px' }}>
          If you’re confused, scared, or just unsure what to do next,
          talking to a real person can make things clearer and safer.
        </p>
      </div>

      {/* Section 1: Where can you go? */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>🏥 Where can you go?</h2>
        <p style={{ color: '#6b7280', marginBottom: '20px' }}>You have safe places you can trust:</p>
        
        <div style={cardStyle}>
          <strong style={{ fontSize: '18px', color: purple }}>Youth-friendly clinics</strong>
          <p style={{ margin: '8px 0 0', color: '#4b5563' }}>Designed for young people. They understand your situation and speak your language.</p>
        </div>

        <div style={cardStyle}>
          <strong style={{ fontSize: '18px', color: purple }}>Local public health centers</strong>
          <p style={{ margin: '8px 0 0', color: '#4b5563' }}>Affordable and accessible. You can ask questions and get support.</p>
        </div>

        <div style={cardStyle}>
          <strong style={{ fontSize: '18px', color: purple }}>School counselors or nurses</strong>
          <p style={{ margin: '8px 0 0', color: '#4b5563' }}>If you feel more comfortable, start with someone in your school.</p>
        </div>
      </section>

      {/* Section 2: What will happen? */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '22px', marginBottom: '8px' }}> What will happen when you go?</h2>
        <p style={{ color: '#6b7280', marginBottom: '20px' }}>Let’s make it less scary 👇</p>

        <div style={{ ...cardStyle, borderLeftColor: '#10B981' }}>
          <strong style={{ fontSize: '18px', color: '#059669' }}>Private consultation</strong>
          <p style={{ margin: '8px 0 0', color: '#4b5563' }}>You will talk one-on-one with a health professional. What you say stays between you and them.</p>
        </div>

        <div style={{ ...cardStyle, borderLeftColor: '#10B981' }}>
          <strong style={{ fontSize: '18px', color: '#059669' }}>No judgment</strong>
          <p style={{ margin: '8px 0 0', color: '#4b5563' }}>You will not be blamed or shamed. Their job is to support you, not judge you.</p>
        </div>

        <div style={{ ...cardStyle, borderLeftColor: '#10B981' }}>
          <strong style={{ fontSize: '18px', color: '#059669' }}>Confidential support</strong>
          <p style={{ margin: '8px 0 0', color: '#4b5563' }}>Your information is protected. You have the right to privacy.</p>
        </div>
      </section>

      {/* Section 3: Why it matters */}
      <section style={{ background: '#F5F3FF', padding: '25px', borderRadius: '20px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '22px', color: purple, marginBottom: '15px' }}>🌱 Why going matters</h2>
        <ul style={{ paddingLeft: '20px', fontSize: '16px', lineHeight: '2' }}>
          <li>You get correct information</li>
          <li>You understand your real options</li>
          <li>You feel less alone and less stressed</li>
          <li>You can make a safe, informed decision</li>
        </ul>
      </section>

      {/* Footer / CTA */}
      <div style={{ textAlign: 'center', padding: '30px 0', borderTop: '2px solid #f3f4f6' }}>
        <h2 style={{ fontSize: '22px', marginBottom: '10px' }}>💬 If you're still unsure…</h2>
        <p style={{ color: '#4b5563', marginBottom: '20px' }}>That’s okay.</p>
        <div style={{ textAlign: 'left', display: 'inline-block', background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
          <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>You can:</p>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li style={{ marginBottom: '8px' }}>Ask your questions here first</li>
            <li style={{ marginBottom: '8px' }}>Think through your situation</li>
            <li>Then decide when you're ready</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
