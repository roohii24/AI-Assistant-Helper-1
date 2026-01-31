import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import os

# Load data
data_path = os.path.join(os.path.dirname(__file__), 'data.csv')
if not os.path.exists(data_path):
    print("Data not found!")
    exit(1)

df = pd.read_csv(data_path)

# Select relevant columns
columns = ['Age', 'MonthlyIncome', 'JobRole', 'JobSatisfaction', 'YearsAtCompany', 'WorkLifeBalance', 'OverTime', 'Attrition']
df = df[columns]

# Preprocessing
le_role = LabelEncoder()
df['JobRole'] = le_role.fit_transform(df['JobRole'])

le_overtime = LabelEncoder()
df['OverTime'] = le_overtime.fit_transform(df['OverTime'])

le_attrition = LabelEncoder()
df['Attrition'] = le_attrition.fit_transform(df['Attrition'])

# Features and Target
X = df.drop('Attrition', axis=1)
y = df['Attrition']

# Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

print(f"Accuracy: {model.score(X_test, y_test)}")

# Save artifacts
with open(os.path.join(os.path.dirname(__file__), 'model.pkl'), 'wb') as f:
    pickle.dump(model, f)

with open(os.path.join(os.path.dirname(__file__), 'encoders.pkl'), 'wb') as f:
    pickle.dump({
        'role': le_role,
        'overtime': le_overtime,
        'attrition': le_attrition
    }, f)

print("Model saved.")
