import Image from 'next/image'
import Hola from './ui/hola';
export default function Page() {
    return (
        <div className='container mx-auto py-10 px-50 bg-background min-h-screen'>
            <div className='max-w-4xl py-10 mx-auto border bg-blue-50 rounded-2xl shadow-md'>
                <h1 className='text-2xl ml-10 font-bold'>Sube tu audio para transcribirlo</h1>
                <p className='text-muted-foreground ml-10 mb-2'>Carga tu archivo de audio para iniciar la transcripción.</p>
                <Hola />
            </div>
        </div>
    );
}


