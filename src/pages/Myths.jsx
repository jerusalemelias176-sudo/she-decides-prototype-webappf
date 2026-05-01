import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function Myths() {
  const [myths, setMyths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(null); // Tracks which myth is clicked

  useEffect(() => {
    const getMyths = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "myths"));
        setMyths(querySnapshot.docs.map(doc => doc.data()));
      } catch (error) {
        console.error("Error fetching myths:", error);
      } finally {
        setLoading(false);
      }
    };
    getMyths();
  }, []);

  const toggleMyth = (index) => {
    // If clicking the one that's already open, close it. Otherwise, open the new one.
    setOpenIndex(openIndex === index ? null : index);
  };

  if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading truths...</div>;

  return (
    <div className="page" style={{ padding: '15px' }}>
      <h2 style={{ textAlign: 'center', color: 'var(--primary)', marginBottom: '20px' }}>💡 Fact vs Myth</h2>
      <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px', marginBottom: '20px' }}>Click on a myth to reveal the truth.</p>
      
      {myths.map((m, i) => (
        <div 
          key={i} 
          onClick={() => toggleMyth(i)}
          className="card" 
          style={{ 
            marginBottom: '15px', 
            padding: '20px', 
            cursor: 'pointer',
            borderLeft: openIndex === i ? '4px solid #10b981' : '4px solid #ef4444',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{ color: openIndex === i ? '#4b5563' : '#ef4444', fontWeight: 'bold', fontSize: '16px' }}>
            {openIndex === i ? '🔽' : '▶️'} MYTH: {m.myth}
          </div>
          
          {/* This part only shows if the openIndex matches this item's index */}
          {openIndex === i && (
            <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
              <div style={{ color: '#10b981', fontWeight: 'bold', marginBottom: '10px' }}>💡 THE TRUTH: {m.fact}</div>
              <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>{m.explanation}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
