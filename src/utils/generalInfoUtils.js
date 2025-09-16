export function addGeneralInfo({ name, email, phone, profession }, setGeneralInfo) {
    if (name && email && phone && profession) {
        const newGeneralInfo = {
            name,
            email,
            phone,
            profession
        }
        setGeneralInfo(newGeneralInfo);
        alert("General Info added successfully!")
        return true
    }
    else {
        alert("Please fill in all fields of general info")
        return false
    }
}

export function openEdit(generalInfo, setEditData, setIsEditing) {
    setEditData({ ...generalInfo });
    setIsEditing(true);
}

export function saveEdit(editData, setGeneralInfo, setIsEditing) {
    setGeneralInfo(editData);
    setIsEditing(false);
}