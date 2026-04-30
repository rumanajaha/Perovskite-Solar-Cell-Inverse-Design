# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# import joblib
# import pandas as pd
# import numpy as np

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Load AI assets
# try:
#     model = joblib.load('models/solar_model.pkl')
#     encoders = joblib.load('models/encoders.pkl')
# except Exception as e:
#     print(f"Model Load Error: {e}")

# class DesignRequest(BaseModel):
#     targetPCE: float
#     architecture: str
#     etl: str
#     htl: str
#     backContact: str

# @app.post("/predict")
# async def predict_cell(data: DesignRequest):
#     try:
#         # Helper to handle unseen labels without crashing
#         def safe_encode(encoder_key, value):
#             val = value.strip()
#             try:
#                 return encoders[encoder_key].transform([val])[0]
#             except ValueError:
#                 # If label is unseen, default to the first known class (index 0)
#                 # This prevents the 400 Bad Request
#                 return 0

#         input_df = pd.DataFrame([{
#             'JV_default_PCE': data.targetPCE,
#             'Cell_architecture': safe_encode('architecture', data.architecture),
#             'ETL_stack_sequence': safe_encode('etl', data.etl),
#             'HTL_stack_sequence': safe_encode('htl', data.htl),
#             'Backcontact_stack_sequence': safe_encode('back_contact', data.backContact)
#         }])

#         preds = model.predict(input_df)[0]

#         return {
#             "metrics": {
#                 "pce": float(data.targetPCE),
#                 "voc": round(float(preds[0]), 3),
#                 "jsc": round(float(preds[1]), 2),
#                 "ff": round(float(preds[2]), 3)
#             },
#             "layers": [
#                 {"name": "Substrate", "material": "SLG / FTO", "thickness": 1100, "color": "#94A3B8", "role": "Substrate"},
#                 {"name": "ETL", "material": data.etl, "thickness": 30, "color": "#38BDF8", "role": "Electron transport"},
#                 {"name": "Perovskite", "material": "Perovskite Absorber", "thickness": 550, "color": "#F59E0B", "role": "Absorber"},
#                 {"name": "HTL", "material": data.htl, "thickness": 180, "color": "#A78BFA", "role": "Hole transport"},
#                 {"name": "Back Contact", "material": data.backContact, "thickness": 80, "color": "#FCD34D", "role": "Metal electrode"}
#             ],
#             "protocol": [
#                 {"step": "Substrate cleaning", "params": "Ultrasonic bath: soap, water, acetone, IPA. UV-Ozone: 15 min."},
#                 {"step": f"{data.etl} deposition", "params": "Spin-coat precursor. Sinter at 150-450C."},
#                 {"step": "Perovskite coating", "params": "Two-step spin coating: 1000 rpm and 6000 rpm."},
#                 {"step": "Antisolvent quench", "params": "Dispense 150uL chlorobenzene at 25s. Anneal at 100C."},
#                 {"step": f"{data.htl} deposition", "params": "Apply solution in N2 glovebox. Oxidize 12h."},
#                 {"step": "Contact evaporation", "params": f"Thermal evaporation of {data.backContact} at 1e-6 mbar."}
#             ]
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run(app, host="0.0.0.0", port=8000)
# @app.post("/predict")
# async def predict_cell(data: DesignRequest):
#     try:
#         # Standard AI Prediction logic
#         arch, etl, htl, bc = data.architecture.strip(), data.etl.strip(), data.htl.strip(), data.backContact.strip()
        
#         input_df = pd.DataFrame([{
#             'JV_default_PCE': data.targetPCE,
#             'Cell_architecture': encoders['architecture'].transform([arch])[0] if arch in encoders['architecture'].classes_ else 0,
#             'ETL_stack_sequence': encoders['etl'].transform([etl])[0] if etl in encoders['etl'].classes_ else 0,
#             'HTL_stack_sequence': encoders['htl'].transform([htl])[0] if htl in encoders['htl'].classes_ else 0,
#             'Backcontact_stack_sequence': encoders['back_contact'].transform([bc])[0] if bc in encoders['back_contact'].classes_ else 0
#         }])
        
#         preds = model.predict(input_df)[0]

#         # Detailed Protocol Engine
#         return {
#             "metrics": {
#                 "pce": data.targetPCE,
#                 "voc": round(float(preds[0]), 3),
#                 "jsc": round(float(preds[1]), 2),
#                 "ff": round(float(preds[2]), 3)
#             },
#             "summary": {"target": data.targetPCE, "architecture": arch},
#             "layers": [
#                 {"layer": "Substrate", "material": "SLG", "deposition": "-", "conditions": "Cleaned, UV-ozone treated", "color": "#475569"},
#                 {"layer": "TCO", "material": "FTO", "deposition": "-", "conditions": "Pre-patterned", "color": "#94A3B8"},
#                 {"layer": "ETL", "material": etl, "deposition": "Spin-coating", "conditions": "150 °C, 30 min sinter", "color": "#38BDF8"},
#                 {"layer": "Perovskite", "material": "CsFAMAPbIBr", "deposition": "Spin-coating", "conditions": "100 °C, 60 min anneal", "color": "#F59E0B"},
#                 {"layer": "HTL", "material": htl, "deposition": "Spin-coating", "conditions": "RT, 12 h oxidation", "color": "#A78BFA"},
#                 {"layer": "Back Contact", "material": bc, "deposition": "Evaporation", "conditions": "80 nm thickness", "color": "#FCD34D"}
#             ],
#             "protocol": [
#                 {
#                     "id": "01",
#                     "title": "Substrate Preparation",
#                     "description": "Clean SLG/FTO substrates sequentially with detergent, deionized water, acetone, and isopropanol in an ultrasonic bath (15 min each).",
#                     "badges": [{"label": "temperature", "value": "RT"}, {"label": "duration", "value": "15 min UV-ozone"}]
#                 },
#                 {
#                     "id": "02",
#                     "title": f"{etl} Deposition",
#                     "description": f"Deposit a compact {etl} layer by spin-coating the precursor solution at 4000 rpm for 30 s and anneal.",
#                     "badges": [{"label": "temperature", "value": "150 °C"}, {"label": "duration", "value": "30 min sinter"}]
#                 },
#                 {
#                     "id": "03",
#                     "title": "Perovskite Deposition",
#                     "description": "Spin-coat the precursor in DMF/DMSO at 1000 rpm for 10 s then 6000 rpm for 30 s, dispensing 150 µL chlorobenzene antisolvent.",
#                     "badges": [{"label": "temperature", "value": "100 °C"}, {"label": "duration", "value": "60 min anneal"}]
#                 },
#                 {
#                     "id": "04",
#                     "title": f"{htl} Deposition",
#                     "description": f"Spin-coat {htl} solution (72 mg/mL in chlorobenzene) at 4000 rpm for 30 s. Oxidize overnight in dry air.",
#                     "badges": [{"label": "temperature", "value": "RT"}, {"label": "duration", "value": "12 h oxidation"}]
#                 },
#                 {
#                     "id": "05",
#                     "title": "Back Contact Deposition",
#                     "description": f"Thermally evaporate a {bc} electrode through a shadow mask under high vacuum at a rate of 0.5 Å/s.",
#                     "badges": [{"label": "thickness", "value": "80 nm"}, {"label": "rate", "value": "0.5 Å/s"}]
#                 }
#             ]
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np

app = FastAPI()

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load AI assets
try:
    model = joblib.load('models/solar_model.pkl')
    encoders = joblib.load('models/encoders.pkl')
except Exception as e:
    print(f"Model Load Error: {e}")

class DesignRequest(BaseModel):
    targetPCE: float
    architecture: str
    etl: str
    htl: str
    backContact: str

@app.post("/predict")
async def predict_cell(data: DesignRequest):
    try:
        # Standardize strings
        arch, etl, htl, bc = data.architecture.strip(), data.etl.strip(), data.htl.strip(), data.backContact.strip()
        
        # Prepare input for XGBoost
        input_df = pd.DataFrame([{
            'JV_default_PCE': data.targetPCE,
            'Cell_architecture': encoders['architecture'].transform([arch])[0] if arch in encoders['architecture'].classes_ else 0,
            'ETL_stack_sequence': encoders['etl'].transform([etl])[0] if etl in encoders['etl'].classes_ else 0,
            'HTL_stack_sequence': encoders['htl'].transform([htl])[0] if htl in encoders['htl'].classes_ else 0,
            'Backcontact_stack_sequence': encoders['back_contact'].transform([bc])[0] if bc in encoders['back_contact'].classes_ else 0
        }])
        
        # Predict Voc, Jsc, FF
        preds = model.predict(input_df)[0]

        # --- DYNAMIC LOGIC (No longer static) ---
        t = data.targetPCE
        # Dynamic Perovskite name based on PCE target
        perovskite_mat = "MAPbI3" if t < 18 else "FA0.83Cs0.17PbI2.5Br0.5" if t < 23 else "Triple Cation (CsFAMAPb)"
        # Dynamic Thickness based on PCE (Approximation)
        p_thickness = int(350 + (t * 10)) 
        etl_thickness = int(25 + (t / 2))

        return {
            "metrics": {
                "pce": round(t, 2),
                "voc": round(float(preds[0]), 3),
                "jsc": round(float(preds[1]), 2),
                "ff": round(float(preds[2]), 3)
            },
            "layers": [
                {"name": "Substrate", "material": "SLG / FTO", "thickness": 1100, "color": "#94A3B8", "role": "Substrate"},
                {"name": "ETL", "material": etl, "thickness": etl_thickness, "color": "#38BDF8", "role": "Electron transport"},
                {"name": "Perovskite", "material": perovskite_mat, "thickness": p_thickness, "color": "#F59E0B", "role": "Absorber"},
                {"name": "HTL", "material": htl, "thickness": 180, "color": "#A78BFA", "role": "Hole transport"},
                {"name": "Back Contact", "material": bc, "thickness": 80, "color": "#FCD34D", "role": "Metal electrode"}
            ],
            "protocol": [
                {"step": "Substrate cleaning", "params": "Ultrasonic bath: soap, water, acetone, IPA. UV-Ozone: 15 min."},
                {"step": f"{etl} deposition", "params": f"Spin-coat at {2000 + (t*100)} rpm. Sinter at 150-450C."},
                {"step": "Perovskite coating", "params": f"Two-step spin coating for {perovskite_mat}."},
                {"step": "Antisolvent quench", "params": f"Chlorobenzene quench at t = {20 + (t/5)}s."},
                {"step": f"{htl} deposition", "params": "Apply solution in N2 glovebox. Oxidize 12h."},
                {"step": "Contact evaporation", "params": f"Thermal evaporation of {bc} at 1e-6 mbar."}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)