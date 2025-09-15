export function addEducation({ school, titleOfStudy, startDate, endDate }, setEducations) {
    if (school && titleOfStudy) {
        const newEducation = {
            id: Date.now(),
            school,
            titleOfStudy,
            startDate,
            endDate,
        };
        setEducations((prev) => [...prev, newEducation]);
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
