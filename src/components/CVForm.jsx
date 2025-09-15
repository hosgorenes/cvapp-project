import { useState } from 'react'
import { Education } from "./Education";
import { Experience } from "./Experience";
import { GeneralInfo } from "./GeneralInfo";
import '../styles/CVForm.css'

export function CVForm() {
  const [generalInfo, setGeneralInfo] = useState({})
  const [educations, setEducations] = useState([])
  const [experiences, setExperiences] = useState([])
  const [isSubmitted, setIsSubmitted] = useState(false);



  const handleSubmitAll = () => {
    const cvData = {
      generalInfo,
      educations,
      experiences,
    };
    console.log("CV Data:", cvData);
    alert("CV Submitted! Check console for details.");
  };

  return (
    <>
      <div className="app-container">
        <div className="form-sections">
          <GeneralInfo generalInfo={generalInfo} setGeneralInfo={setGeneralInfo} />
          <Education educations={educations} setEducations={setEducations} />
          <Experience experiences={experiences} setExperiences={setExperiences} />
        </div>
        <div className="form-submit">
          <button onClick={handleSubmitAll} className="submit-all-button">SUBMIT ALL</button>
        </div>
      </div>

    </>
  );
}
