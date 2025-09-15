import { useState } from 'react'
import '../styles/GeneralInfo.css'

export function GeneralInfo({ generalInfo, setGeneralInfo }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [profession, setProfession] = useState('')

    function handleSubmitGeneralInfo() {
        if (name && email && phone && profession) {
            const newGeneralInfo = {
                name,
                email,
                phone,
                profession
            }
            setGeneralInfo(newGeneralInfo)

            setName('');
            setEmail('');
            setPhone('');
            setProfession('');
        }
    }

    return (
        <>
            <div className="general-info-container">
                <h1>General Info</h1>
                <input type="text" placeholder="Name"
                    value={name} onChange={(e) => setName(e.target.value)} />

                <input type="email" placeholder="Email"
                    value={email} onChange={(e) => setEmail(e.target.value)} />

                <input type="tel" placeholder="Phone"
                    value={phone} onChange={(e) => setPhone(e.target.value)} />

                <input type="text" placeholder="Profession"
                    value={profession} onChange={(e) => setProfession(e.target.value)} />
                <button onClick={handleSubmitGeneralInfo}>Submit</button>
            </div>
        </>
    )
}
