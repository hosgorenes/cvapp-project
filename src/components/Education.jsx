import '../styles/Education.css'
import { useState } from 'react'
import { addEducation, openEdit, saveEdit, deleteEducation } from '../utils/educationUtils'

export function Education({ educations, setEducations }) {
    const [school, setSchool] = useState('')
    const [titleOfStudy, setTitleOfStudy] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState([]);

    function handleAddEducation() {
        const success = addEducation({ school, titleOfStudy, startDate, endDate }, setEducations);
        if (success) {
            setSchool('');
            setTitleOfStudy('');
            setStartDate('');
            setEndDate('');
        }
    }

    function handleOpenEdit() {
        openEdit(educations, setEditData, setIsEditing);
    }

    function handleSaveEdit() {
        saveEdit(editData, setEducations, setIsEditing);
    }

    function handleDeleteFunction(id) {
        deleteEducation(id, setEducations);
        setEditData(prev => prev.filter(edu => edu.id !== id));
    }

    return (
        <>
            <div className="education-container">
                <h1>Education</h1>
                <input type="text" placeholder="School"
                    value={school} onChange={(e) => setSchool(e.target.value)} />

                <input type="text" placeholder="Title of Study"
                    value={titleOfStudy} onChange={(e) => setTitleOfStudy(e.target.value)} />

                <input type="text" placeholder="Start Date"
                    value={startDate} onChange={(e) => setStartDate(e.target.value)} />

                <input type="text" placeholder="End Date"
                    value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <button onClick={handleAddEducation}>Add Education</button>
                {educations.length > 0 && (
                    <button onClick={handleOpenEdit}>
                        Edit
                    </button>
                )}

            </div >
            {/* Modal (edit ekranı) */}
            {isEditing && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Edit Education</h3>
                        {editData.map((edu, index) => (
                            <div key={edu.id} className="edit-block">
                                <h4>Education {index + 1}</h4>

                                <div className="form-row">
                                    <label>School:</label>
                                    <input
                                        type="text"
                                        value={edu.school}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].school = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>

                                <div className="form-row">
                                    <label>Title of Study:</label>
                                    <input
                                        type="text"
                                        value={edu.titleOfStudy}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].titleOfStudy = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>

                                <div className="form-row">
                                    <label>Start Date:</label>
                                    <input
                                        type="text"
                                        value={edu.startDate}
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
                                        value={edu.endDate}
                                        onChange={(e) => {
                                            const newData = [...editData];
                                            newData[index].endDate = e.target.value;
                                            setEditData(newData);
                                        }}
                                    />
                                </div>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDeleteFunction(edu.id)}
                                >
                                    Delete Education {index + 1}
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