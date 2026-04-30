import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import joblib
import os

def train():
    data_path = 'data/solar_cells.csv'
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found.")
        return

    df = pd.read_csv(data_path, low_memory=False)
    
    # Remove rows with missing target values
    targets = ['JV_default_Voc', 'JV_default_Jsc', 'JV_default_FF', 'JV_default_PCE']
    df = df.dropna(subset=targets)

    # Clean categorical strings to prevent "unseen label" errors
    cat_map = {
        'architecture': 'Cell_architecture',
        'etl': 'ETL_stack_sequence',
        'htl': 'HTL_stack_sequence',
        'back_contact': 'Backcontact_stack_sequence'
    }

    encoders = {}
    for key, csv_col in cat_map.items():
        # Strip whitespace and convert to string
        df[csv_col] = df[csv_col].astype(str).str.strip()
        le = LabelEncoder()
        df[csv_col] = le.fit_transform(df[csv_col])
        encoders[key] = le
    
    X = df[['JV_default_PCE'] + list(cat_map.values())]
    y = df[['JV_default_Voc', 'JV_default_Jsc', 'JV_default_FF']]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.1, random_state=42)
    
    model = xgb.XGBRegressor(
        n_estimators=1000,
        learning_rate=0.05,
        max_depth=7,
        objective='reg:squarederror'
    )
    
    print("Training model...")
    model.fit(X_train, y_train)

    os.makedirs('models', exist_ok=True)
    joblib.dump(model, 'models/solar_model.pkl')
    joblib.dump(encoders, 'models/encoders.pkl')
    print("Training complete. Models saved.")

if __name__ == "__main__":
    train()