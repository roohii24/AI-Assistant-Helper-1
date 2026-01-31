import sys
import json
import os

try:
    # Try to import ML libraries
    import pandas as pd
    import pickle
    import numpy as np
    
    # Load model and encoders
    base_path = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(base_path, 'model.pkl')
    encoders_path = os.path.join(base_path, 'encoders.pkl')

    if not os.path.exists(model_path) or not os.path.exists(encoders_path):
        raise FileNotFoundError("Model files not found")

    with open(model_path, 'rb') as f:
        model = pickle.load(f)

    with open(encoders_path, 'rb') as f:
        encoders = pickle.load(f)

    # Parse args
    age = int(sys.argv[1])
    income = int(sys.argv[2])
    role = sys.argv[3]
    satisfaction = int(sys.argv[4])
    years = int(sys.argv[5])
    worklife = int(sys.argv[6])
    overtime = sys.argv[7]

    # Encode inputs
    try:
        role_encoded = encoders['role'].transform([role])[0]
    except ValueError:
        role_encoded = 0 # Fallback
        
    overtime_encoded = encoders['overtime'].transform([overtime])[0]

    # Create DF
    features = pd.DataFrame([[age, income, role_encoded, satisfaction, years, worklife, overtime_encoded]], 
                            columns=['Age', 'MonthlyIncome', 'JobRole', 'JobSatisfaction', 'YearsAtCompany', 'WorkLifeBalance', 'OverTime'])

    # Predict
    prediction_idx = model.predict(features)[0]
    prediction = encoders['attrition'].inverse_transform([prediction_idx])[0]
    
    # Confidence
    proba = model.predict_proba(features)[0]
    confidence = proba[prediction_idx]

    result = {
        "prediction": "Likely to Leave" if prediction == 'Yes' else "Likely to Stay",
        "confidence": round(confidence * 100, 2),
        "source": "ML Model"
    }

    print(json.dumps(result))

except Exception as e:
    # Fallback / Mock Logic if ML fails
    # Simple heuristics for POC
    try:
        age = int(sys.argv[1])
        satisfaction = int(sys.argv[4])
        years = int(sys.argv[5])
        overtime = sys.argv[7]
        
        score = 0
        if satisfaction <= 2: score += 30
        if overtime == 'Yes': score += 25
        if years < 2: score += 20
        if age < 30: score += 10
        
        is_leaving = score > 40
        confidence = min(score + 30, 95) if is_leaving else min(100 - score, 95)
        
        result = {
            "prediction": "Likely to Leave" if is_leaving else "Likely to Stay",
            "confidence": float(confidence),
            "source": "Heuristic (Fallback)",
            "note": "ML model unavailable, using rule-based logic."
        }
        print(json.dumps(result))
    except:
        print(json.dumps({
            "prediction": "Error",
            "confidence": 0,
            "error": str(e)
        }))
