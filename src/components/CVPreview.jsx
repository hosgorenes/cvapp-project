import '../styles/CVPreview.css';

export function CVPreview({ generalInfo, educations, experiences }) {
    return (
        <div className="cv-preview">
            <h1>{generalInfo.name}</h1>
            <p>
                {generalInfo.email} | {generalInfo.phone} | {generalInfo.profession}
            </p>

            <h2>Education</h2>
            <ul>
                {educations.map((edu) => (
                    <li key={edu.id}>
                        <strong>{edu.school}</strong> - {edu.titleOfStudy}
                        ({edu.startDate} - {edu.endDate})
                    </li>
                ))}
            </ul>

            <h2>Experience</h2>
            <ul>
                {experiences.map((exp) => (
                    <li key={exp.id}>
                        <strong>{exp.company}</strong> - {exp.position}
                        ({exp.startDate} - {exp.endDate})
                    </li>
                ))}
            </ul>
        </div>
    );
}
