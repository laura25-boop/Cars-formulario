import { useState, useEffect } from 'react'
import Card from './components/Card'
import axios from 'axios'

export default function App() {
  const [tarjetas, setTarjetas] = useState([])
  const [popupData, setPopupData] = useState(null)
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [imagen, setImagen] = useState('')
  const [publicando, setPublicando] = useState(false)

  useEffect(() => {
    axios
      .get('http://localhost:3003/tarjetas')
      .then((response) => setTarjetas(response.data))
      .catch((error) => console.error('Error al obtener las tarjetas:', error))
  }, [])

  // Publicar nueva tarjeta
  const handlePublicar = (e) => {
    e.preventDefault()
    if (!titulo || !descripcion || !imagen) return
    setPublicando(true)
    axios
      .post('http://localhost:3003/tarjetas', {
        titulo,
        descripcion,
        imagen,
      })
      .then((res) => {
        setTarjetas([...tarjetas, res.data])
        setTitulo('')
        setDescripcion('')
        setImagen('')
      })
      .finally(() => setPublicando(false))
  }

  // Eliminar tarjeta
  const handleEliminar = (id) => {
    axios.delete(`http://localhost:3003/tarjetas/${id}`).then(() => {
      setTarjetas(tarjetas.filter((t) => t.id !== id))
      setPopupData(null)
    })
  }

  return (
    <div className="relative">
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-5xl font-bold mb-6 text-center">Galería de Imágenes</h1>
        {/* Formulario */}
        <form onSubmit={handlePublicar} className="mb-8 flex flex-col gap-4 bg-pink-300 p-4 rounded shadow">
          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="p-5 border rounded"
            required
          />
          <textarea
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="p-5 border rounded"
            required
          />
          <input
            type="url"
            placeholder="URL de la imagen"
            value={imagen}
            onChange={(e) => setImagen(e.target.value)}
            className="p-5 border "
            required
          />
          <button
            type="submit"
            className="bg-purple-600 text-white px-4 py-5 rounded hover:bg-purple-900"
            disabled={publicando}
          >
            {publicando ? "Publicando..." : "Publicar"}
          </button>
        </form>
        {/* Tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tarjetas.map((tarjeta) => (
            <div key={tarjeta.id} className="relative">
              <Card
                {...tarjeta}
                onClick={() => setPopupData(tarjeta)}
              />
              <button
                onClick={() => handleEliminar(tarjeta.id)}
                className="absolute top-2 right-2 bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-900"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>

      {popupData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md relative mx-auto transition-all duration-300 transform scale-100 opacity-100 animate-fade-in">
            <h2 className="text-xl font-bold mb-4">{popupData.titulo}</h2>
            <img
              src={popupData.imagen}
              alt={popupData.titulo}
              className="w-full h-48 object-cover mb-4"
            />
            <p className="text-gray-600">{popupData.descripcion}</p>
            <button
              className="absolute top-2 right-3 text-gray-500 font-bold hover:text-black"
              onClick={() => setPopupData(null)}
            >
              &times;
            </button>
            <button
              onClick={() => handleEliminar(popupData.id)}
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-900"
            >
              Eliminar tarjeta
            </button>
          </div>
        </div>
      )}
    </div>
  );
}