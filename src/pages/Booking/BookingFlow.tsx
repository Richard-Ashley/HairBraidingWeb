import { useState } from 'react'
import { FiCalendar, FiCheckCircle } from 'react-icons/fi'

export default function BookingFlow() {
  const [step, setStep] = useState(1)
  return (
    <div className="container">
      <div className="section-title">Booking</div>
      <div className="card">
        {step === 1 && (
          <div>
            <div className="title">Choose a service</div>
            <div className="list">
              <div className="list-item"><span>Knotless Braids</span><button className="btn" onClick={() => setStep(2)}>Select</button></div>
              <div className="list-item"><span>Cornrows</span><button className="btn" onClick={() => setStep(2)}>Select</button></div>
              <div className="list-item"><span>Box Braids</span><button className="btn" onClick={() => setStep(2)}>Select</button></div>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <div className="title">Pick date & time</div>
            <div className="list">
              {["Mon 10:00", "Wed 14:00", "Fri 11:30"].map((d) => (
                <div key={d} className="list-item"><span><FiCalendar /> {d}</span><button className="btn" onClick={() => setStep(3)}>Choose</button></div>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <div className="title">Confirm booking</div>
            <p className="muted">Service: Knotless Braids • Duration: 3h • Price: $120</p>
            <button className="btn primary"><FiCheckCircle /> Confirm</button>
          </div>
        )}
      </div>
    </div>
  )
}
