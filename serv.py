from flask import Flask,request, jsonify
import whisper #modelo a usar
import os 
from flask_cors import CORS

app=Flask(__name__)
CORS(app)
#funcion para transcribir el archivo en formato mp3
def transcribir_con_timestamps(archivo_audio):
    model = whisper.load_model("base")#seleccion de modelo
    resultado = model.transcribe(archivo_audio)
    
    for segment in resultado["segments"]:
        start = segment["start"]
        end = segment["end"]
        text = segment["text"]
       # print(f"[{start:.2f}s - {end:.2f}s]: {text}")
    
    return resultado["text"]

@app.route("/transcribir", methods=["POST"])#ruta
def transcribir():
    if "file" not in request.files:
        return jsonify({"error": "No hay archivo Error"}), 400
    
    archivo_audio = request.files["file"]
    ruta_archivo = os.path.join("uploads", archivo_audio.filename)
    archivo_audio.save(ruta_archivo)

    texto_transcrito = transcribir_con_timestamps(ruta_archivo)
    print(texto_transcrito)
    return jsonify({"texto": texto_transcrito})#retornar resultado

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)