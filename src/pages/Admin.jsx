import Admin from './pages/Admin';
import React, { useState } from 'react';
import { db } from '../services/firebase';
import { collection, doc, setDoc } from 'firebase/firestore';

export default function Admin() {
  const [status, setStatus] = useState("Ready to sync database...");

  const mythsData = [
    {
      "category": "PREGNANCY",
      "myth": "You can’t get pregnant the first time you have sex.",
      "fact": "You can get pregnant the very first time.",
      "explanation": "Your body doesn't 'wait'—if you are ovulating and have unprotected sex, pregnancy can happen regardless of it being your first time or 100th time."
    },
    {
      "category": "PREGNANCY",
      "myth": "You can’t get pregnant if you have sex during your period.",
      "fact": "It is unlikely, but still possible.",
      "explanation": "Sperm can live inside you for up to 5 days. If you have a short cycle, you could get pregnant shortly after your period ends from sex that happened during your period."
    },
    {
      "category": "CONTRACEPTION",
      "myth": "Pulling out (withdrawal) is a safe way to prevent pregnancy.",
      "fact": "Pulling out is very risky and unreliable.",
      "explanation": "Fluid released before the man finishes (pre-cum) can contain thousands of sperm. It only takes one sperm to cause pregnancy."
    },
    {
      "category": "CONTRACEPTION",
      "myth": "The emergency pill (morning-after pill) causes an abortion.",
      "fact": "It is NOT an abortion pill.",
      "explanation": "It works by stopping the egg from being released. If you are already pregnant, the pill will not work and will not harm the pregnancy."
    },
    {
      "category": "CONTRACEPTION",
      "myth": "Birth control causes you to be infertile (unable to have kids) forever.",
      "fact": "Birth control does NOT cause infertility.",
      "explanation": "As soon as you stop using most birth control methods, your fertility returns to normal. It is a temporary way to plan your future."
    },
    {
      "category": "RESPONSIBILITY",
      "myth": "Only girls are responsible for preventing pregnancy.",
      "fact": "Protection is a shared responsibility for both partners.",
      "explanation": "Both people are involved in sex, so both should care about safety. A responsible partner talks about protection and uses condoms."
    }
  ];

  const uploadFullDatabase = async () => {
    setStatus("Cleaning and uploading myths...");
    try {
      for (let i = 0; i < mythsData.length; i++) {
        // myth_0, myth_1 etc ensures clean overwriting
        await setDoc(doc(db, "myths", `myth_${i}`), mythsData[i]);
      }
      setStatus("✅ Success! Database is fully updated with 6 categorized myths.");
    } catch (e) {
      console.error(e);
      setStatus("❌ Error: " + e.message);
    }
  };

  return (
    <div className="page" style={{ textAlign: 'center' }}>
      <div className="card">
        <h3>Master Database Sync</h3>
        <p>This will push your complete, categorized dataset to Firebase.</p>
        <button className="btn-p" onClick={uploadFullDatabase} style={{ marginTop: '20px' }}>
          Sync All Myths Now
        </button>
        <p style={{ marginTop: '20px', fontWeight: 'bold', color: status.includes('✅') ? 'green' : 'red' }}>
          {status}
        </p>
      </div>
    </div>
  );
}
