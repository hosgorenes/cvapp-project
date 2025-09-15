export function addExperience({ company, position, startDate, endDate }, setExperiences) {
    if (company && position) {
        const newExperience = {
            id: Date.now(),
            company,
            position,
            startDate,
            endDate
        }
        setExperiences(prev => [...prev, newExperience])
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