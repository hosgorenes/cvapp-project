import '../styles/Experience.css'
import { useState } from 'react'
import { addExperience, openEdit, saveEdit, deleteExperience } from '../utils/experienceUtils'

export function Experience({ experiences, setExperiences }) {
    const [company, setCompany] = useState('')
    const [position, setPosition] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState([]);


    function handleAddExperience() {
        const success = addExperience({ company, position, startDate, endDate }, setExperiences);
        if (success) {
            setCompany('');
            setPosition('');
            setStartDate('');
            setEndDate('');
        }
    }
    function handleOpenEdit() {
        openEdit(experiences, setEditData, setIsEditing);
    }

    function handleSaveEdit() {
        saveEdit(editData, setExperiences, setIsEditing);
    }

    function handleDeleteFunction(id) {
        deleteExperience(id, setExperiences);
        setEditData(prev => prev.filter(exp => exp.id !== id));
    }

    return (
        <>
            <div className="experience-container">
                <h1>Experience</h1>
                <input type="text" placeholder="Company"
                    value={company} onChange={(e) => setCompany(e.target.value)} />

                <input type="text" placeholder="Position"
                    value={position} onChange={(e) => setPosition(e.target.value)} />

                <input type="text" placeholder="Start Date"
                    value={startDate} onChange={(e) => setStartDate(e.target.value)} />

                <input type="text" placeholder="End Date"
                    value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <button type="button" onClick={handleAddExperience}>
                    Add Experience
                </button>

                {experiences.length > 0 &&
                    <button onClick={handleOpenEdit}>Edit</button>}
            </div>
            {isEditing && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Edit Experience</h3>
                        {editData.map((exp, index) => (
                            <div key={exp.id} className="edit-block">
                                <h4>Company {index + 1}</h4>

                                <div className="form-row">
                                    <label>Company:</label>
                                    <input
                                        type="text"
                                        value={exp.company}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].company = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>

                                <div className="form-row">
                                    <label>Position:</label>
                                    <input
                                        type="text"
                                        value={exp.position}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].position = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>

                                <div className="form-row">
                                    <label>Start Date:  </label>
                                    <input
                                        type="text"
                                        value={exp.startDate}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].startDate = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>

                                <div className="form-row">
                                    <label>End Date:</label>
                                    <input
                                        type="text"
                                        value={exp.endDate}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].endDate = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDeleteFunction(exp.id)}
                                >
                                    Delete Experience {index + 1}
                                </button>
                            </div>

                        ))}
                        <button className="save-btn" type="button" onClick={handleSaveEdit}>Save</button>
                        <button className="cancel-btn" type="button" onClick={() => setIsEditing(false)}>Cancel</button>

                    </div>
                </div>
            )}

        </>
    );
}