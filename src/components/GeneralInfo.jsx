import { useState } from 'react'
import '../styles/GeneralInfo.css'
import { addGeneralInfo, openEdit, saveEdit } from '../utils/generalInfoUtils'

export function GeneralInfo({ generalInfo, setGeneralInfo }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [profession, setProfession] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [editData, setEditData] = useState({})

    function handleSubmitGeneralInfo() {
        const success = addGeneralInfo({ name, email, phone, profession }, setGeneralInfo)
        if (success) {
            setName('')
            setEmail('')
            setPhone('')
            setProfession('')
        }
    }

    function handleOpenEdit() {
        setEditData({ ...generalInfo })
        setIsEditing(true)
    }

    function handleSaveEdit() {
        saveEdit(editData, setGeneralInfo, setIsEditing)
    }

    return (
        <>
            <div className="general-info-container">
                <h1>General Info</h1>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="tel"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Profession"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                />

                {Object.keys(generalInfo).length === 0 ? (
                    <button onClick={handleSubmitGeneralInfo}>Submit</button>
                ) : (
                    <button onClick={handleOpenEdit}>Edit</button>
                )}
            </div>

            {isEditing && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Edit General Info</h3>

                        <div className="edit-block">
                            <div className="form-row">
                                <label>Full Name:</label>
                                <input
                                    type="text"
                                    value={editData.name || ''}
                                    onChange={(e) =>
                                        setEditData((prev) => ({ ...prev, name: e.target.value }))
                                    }
                                />
                            </div>

                            <div className="form-row">
                                <label>Email:</label>
                                <input
                                    type="email"
                                    value={editData.email || ''}
                                    onChange={(e) =>
                                        setEditData((prev) => ({ ...prev, email: e.target.value }))
                                    }
                                />
                            </div>

                            <div className="form-row">
                                <label>Phone:</label>
                                <input
                                    type="text"
                                    value={editData.phone || ''}
                                    onChange={(e) =>
                                        setEditData((prev) => ({ ...prev, phone: e.target.value }))
                                    }
                                />
                            </div>

                            <div className="form-row">
                                <label>Profession:</label>
                                <input
                                    type="text"
                                    value={editData.profession || ''}
                                    onChange={(e) =>
                                        setEditData((prev) => ({
                                            ...prev,
                                            profession: e.target.value,
                                        }))
                                    }
                                />
                            </div>
                        </div>

                        <button type="button" onClick={handleSaveEdit}>
                            Save
                        </button>
                        <button type="button" onClick={() => setIsEditing(false)}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}
