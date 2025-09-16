export function addEducation({ school, titleOfStudy, startDate, endDate }, setEducations) {
    if (school && titleOfStudy && startDate && endDate) {
        const newEducation = {
            id: Date.now(),
            school,
            titleOfStudy,
            startDate,
            endDate,
        };
        setEducations((prev) => [...prev, newEducation]);
        alert("Education added successfully!");
        return true;
    }
    else {
        alert("Please fill in all fields of education");
        return false;
    }
}

export function openEdit(educations, setEditData, setIsEditing) {
    setEditData([...educations]); // mevcut datayı kopyala
    setIsEditing(true);
}

export function saveEdit(editData, setEducations, setIsEditing) {
    setEducations(editData);
    setIsEditing(false);
}

export function deleteEducation(id, setEducations) {
    setEducations(prev => prev.filter(edu => edu.id !== id));
}
