export const MOCK_PATIENTS = [
  {
    id: "P-1001",
    name: "Sarah Jenkins",
    age: 45,
    gender: "Female",
    bloodType: "O+",
    contact: "555-0123",
    history: ["Hypertension", "Type 2 Diabetes"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  {
    id: "P-1002",
    name: "Michael Chen",
    age: 32,
    gender: "Male",
    bloodType: "A-",
    contact: "555-0198",
    history: ["Asthma"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
  },
  {
    id: "P-1003",
    name: "Emily Doe",
    age: 28,
    gender: "Female",
    bloodType: "B+",
    contact: "555-0144",
    history: ["None"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"
  }
];

export const INITIAL_RECORDS = [
  {
    id: "REC-2024-001",
    patientId: "P-1001",
    date: "2024-02-15",
    type: "Lab Report",
    doctor: "Dr. Smith",
    status: "Verified",
    data: {
      diagnosis: "Elevated Blood Glucose",
      vitals: { bp: "140/90", hr: "82", temp: "98.6" },
      medications: ["Metformin 500mg"],
      notes: "Patient shows signs of uncontrolled sugar levels. Recommended dietary changes."
    },
    aiInsights: {
      riskLevel: "High",
      suggestions: ["Schedule HbA1c test", "Cardiology referral"],
      confidence: 0.98
    }
  },
  {
    id: "REC-2024-002",
    patientId: "P-1002",
    date: "2024-02-10",
    type: "Prescription",
    doctor: "Dr. Jones",
    status: "Verified",
    data: {
      diagnosis: "Acute Bronchitis",
      vitals: { bp: "120/80", hr: "75", temp: "99.2" },
      medications: ["Albuterol Inhaler", "Amoxicillin 500mg"],
      notes: "Wheezing heard on examination. Prescribed antibiotics."
    },
    aiInsights: {
      riskLevel: "Medium",
      suggestions: ["Follow up in 1 week", "Monitor oxygen saturation"],
      confidence: 0.92
    }
  }
];

// Simulate AI Processing Delay and Extraction
export const simulateAIExtraction = (file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Return randomized mock data based on "file analysis"
      const isHighRisk = Math.random() > 0.5;
      
      resolve({
        diagnosis: isHighRisk ? "Pneumonia (Suspected)" : "Viral Upper Respiratory Infection",
        vitals: {
          bp: "125/82",
          hr: Math.floor(Math.random() * (100 - 60) + 60).toString(),
          temp: isHighRisk ? "101.4" : "98.8"
        },
        medications: isHighRisk ? ["Azithromycin 250mg", "Tylenol"] : ["Ibuprofen", "Rest/Fluids"],
        notes: "Extracted from uploaded document. Handwriting confidence: 94%.",
        aiInsights: {
          riskLevel: isHighRisk ? "High" : "Low",
          suggestions: isHighRisk ? ["Chest X-Ray Immediate", "Sputum Culture"] : ["Hydration", "Isolation"],
          confidence: parseFloat((Math.random() * (0.99 - 0.85) + 0.85).toFixed(2))
        }
      });
    }, 3500); // 3.5s simulated delay
  });
};
