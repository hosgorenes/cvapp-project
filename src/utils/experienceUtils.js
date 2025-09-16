export function addExperience({ company, position, startDate, endDate }, setExperiences) {
    if (company && position && startDate && endDate) {
        const newExperience = {
            id: Date.now(),
            company,
            position,
            startDate,
            endDate
        }
        setExperiences(prev => [...prev, newExperience])
        alert("Experience added successfully!")
        return true
    }
    else {
        alert("Please fill in all fields of experience")
        return false
    }
}

export function openEdit(experiences, setEditData, setIsEditing) {
    setEditData([...experiences])
    setIsEditing(true)
}

export function saveEdit(editData, setExperiences, setIsEditing) {
    setExperiences(editData)
    setIsEditing(false)
}

export function deleteExperience(id, setExperiences) {
    setExperiences(prev => prev.filter(exp => exp.id !== id))
}