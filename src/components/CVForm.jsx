import { useState } from 'react'
import { Education } from "./Education";
import { Experience } from "./Experience";
import { GeneralInfo } from "./GeneralInfo";
import { CVPreview } from "./CVPreview";  // ✅ ekledik
import '../styles/CVForm.css'

export function CVForm() {
  const [generalInfo, setGeneralInfo] = useState({})
  const [educations, setEducations] = useState([])
  const [experiences, setExperiences] = useState([])
  const [showPreview, setShowPreview] = useState(false);

  function handleSubmitAll() {
    // Butona basıldığında preview açılır
    setShowPreview(true);
  }

  return (
    <>
      <div className="app-container">
        {!showPreview ? (
          <>
            <div className="form-sections">
              <GeneralInfo generalInfo={generalInfo} setGeneralInfo={setGeneralInfo} />
              <Education educations={educations} setEducations={setEducations} />
              <Experience experiences={experiences} setExperiences={setExperiences} />
            </div>
            <div className="form-submit">
              <button onClick={handleSubmitAll} className="submit-all-button">
                CREATE CV
              </button>
            </div>
          </>
        ) : (
          <CVPreview
            generalInfo={generalInfo}
            educations={educations}
            experiences={experiences}
          />
        )}
      </div>
    </>
  );
}
