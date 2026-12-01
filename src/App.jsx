
import { useState } from 'react'
import { supabase } from './supabase'
import './App.css'

const services = [
  { id: 1, name: 'Corte clásico', price: 10 },
  { id: 2, name: 'Degradado (Fade)', price: 15 },
  { id: 3, name: 'Corte + barba', price: 25 },
  { id: 4, name: 'Arreglo de barba', price: 20 },
  { id: 5, name: 'Cejas', price: 15 },
  { id: 6, name: 'Diseños y líneas', price: 20 },
  { id: 7, name: 'Lavado de cabello', price: 10 },
]

function App() {
  const [selected, setSelected] = useState([])
const [page, setPage] = useState('home')
const [selectedDate, setSelectedDate] = useState('')
const [selectedTime, setSelectedTime] = useState('')

  const total = selected.reduce((sum, id) => {
    const service = services.find(item => item.id === id)
    return sum + (service ? service.price : 0)
  }, 0)

  function toggleService(id) {
    setSelected(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    )
  }

  async function confirmBooking() {
    if (selected.length === 0) {
      alert('Selecciona al menos un servicio.')
      return
    }

    if (!selectedDate || !selectedTime) {
      alert('Selecciona una fecha y una hora.')
      return
    }

    const customerName = prompt('¿Cuál es tu nombre?')
    if (!customerName || !customerName.trim()) return

    const customerPhone = prompt('¿Cuál es tu número de teléfono?')
    if (!customerPhone || !customerPhone.trim()) return

    const selectedServices = selected.map(id =>
      services.find(item => item.id === id)
    )

    const { error } = await supabase
      .from('appointments')
      .insert({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        services: selectedServices,
        appointment_date: selectedDate,
        appointment_time: selectedTime,
        total: total,
        deposit: total / 2,
        status: 'pending'
      })

    if (error) {
      console.error(error)
      alert('No se pudo guardar la cita: ' + error.message)
      return
    }

    alert('¡Tu solicitud de cita se guardó correctamente!')

    setSelected([])
    setSelectedDate('')
    setSelectedTime('')
  }

  

  return (
    <div className="app">

      <header className="header">
        <h1>TONY <span>BARBER</span></h1>

        <nav>
          <button onClick={() => setPage('home')}>
            INICIO
          </button>

<button onClick={() => setPage('booking')}>
  RESERVAR
</button>

<button onClick={() => setPage('myAppointments')}>
  MIS CITAS
</button>   
     </nav>
      </header>

      {page === 'home' ? (

        <main className="hero">
          <h2>BIENVENIDO A TONY BARBER</h2>
          <p>Tu estilo, nuestra pasión.</p>
          <p>Calidad y precisión en cada corte.</p>

          <button
            className="reserve"
            onClick={() => setPage('booking')}
          >
            RESERVAR MI CITA
          </button>
                </main>

      ) : page === 'myAppointments' ? (

        <main className="booking">
          <button
            className="back"
            onClick={() => setPage('home')}
          >
            ← VOLVER AL INICIO
          </button>

          <h2>Mis citas</h2>
<p>Consulta tus próximas reservas.</p>

<input
  type="text"
  placeholder="Escribe tu nombre"
/>

<input
  type="tel"
  placeholder="Escribe tu número de teléfono"
/>

<button className="reserve">
  BUSCAR MIS CITAS
</button>

        </main>

      ) : (

        <main className="booking">
          <button
            className="back"
            onClick={() => setPage('home')}
          >
            ← VOLVER AL INICIO
          </button>

          <h2>Reserva tu cita</h2>
          <p>Selecciona tus servicios:</p>

          <div className="service-list">
            {services.map(service => (
              <button
                key={service.id}
                className="service"
                onClick={() => toggleService(service.id)}
                style={{
                  background: selected.includes(service.id)
                    ? '#55401c'
                    : '#222222'
                }}
              >
                <span>
                  {service.name}
                  {selected.includes(service.id) ? ' ✓' : ' +'}
                </span>

                <strong>
                  S/ {service.price.toFixed(2)}
                </strong>
              </button>
            ))}
          </div>


          <div className="summary">
            <h3>Resumen de tu reserva</h3>            <p>PRUEBA: {selected.length}</p>

            <p>Servicios: {selected.length}</p>
            <p>Total: S/ {total.toFixed(2)}</p>
            <p>Adelanto (50 %): S/ {(total / 2).toFixed(2)}</p>
            <p>Resto: S/ {(total / 2).toFixed(2)}</p>
          </div>

          <div className="summary">
            <h3>Elige tu fecha y hora</h3>

            <p>Fecha de tu cita:</p>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />

            <p>Hora de tu cita:</p>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
            >
              <option value="">Selecciona una hora</option>
              {Array.from({ length: 22 }, (_, i) => {
                const minutes = 9 * 60 + i * 30
                const hours = Math.floor(minutes / 60)
                const mins = minutes % 60
                const time = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`

                return (
                  <option key={time} value={time}>
                    {time}
                  </option>
                )
              })}
            </select>
          </div>

<button className="reserve" onClick={confirmBooking}>
  CONFIRMAR MI CITA
</button>

        </main>
      )}

      <footer>
        <p>TONY BARBER © 2026</p>
      </footer>


    </div>
  )
}

export default App
