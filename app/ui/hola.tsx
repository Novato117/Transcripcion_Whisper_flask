"use client";
import { useState } from "react";
import LoadingBar from "../components/load"; // Ajusta la ruta 
export default function Hola() {
    const [file, setFile] = useState<File | null>(null);
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };//se seleccionara un archivo en formato mp3
    const handleSubmit = async () => {
        if (!file) return alert("Selecciona un archivo");

        const formData = new FormData();
        formData.append("file", file);
        setLoading(true);
        //se realiza el envio de el archivo a el servidor
        const res = await fetch('http://localhost/transcribir', {
            method: "POST",
            body: formData,
        });
        //se obtendra una respuesta de el servidor
        const data = await res.json();
        setText(data.texto);
        setLoading(false);
        console.log("Respuesta:", data);
        console.log("Texto transcrito:", data.texto); //podemos obtener la transcripcion hecha 
    };
    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">Carga tu audio</h1>
            <p className="mb-2">Formato soportado: MP3</p>
            <label htmlFor="file-upload">
                <div className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-2 rounded cursor-pointer inline-block mb-4">
                    Seleccionar archivo
                </div>
            </label>
            <input
                id="file-upload"
                type="file"
                accept="audio/mp3,video/mp4"
                onChange={handleChange}
                className="hidden"
            /><br></br>
            {file && (
                <p className="text-muted-foreground mb-2">
                    Archivo seleccionado: <strong>{file.name}</strong>
                </p>
            )}
            <button
                onClick={handleSubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded cursor-pointer"
                disabled={loading}
            >
                {loading ? 'Transcribiendo...' : 'Subir y Transcribir'}
            </button>
            {loading && <LoadingBar />}
            {text && !loading && (
                <div className="mt-6 p-4 border rounded bg-gray-100 whitespace-pre-wrap">
                    <h2 className="font-semibold mb-2">Transcripción:</h2>
                    {text}
                </div>
            )}
        </div>
    );
}
