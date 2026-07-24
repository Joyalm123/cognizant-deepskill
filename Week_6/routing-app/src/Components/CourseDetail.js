import React from 'react';
import { useParams, Link } from 'react-router-dom';

const courseData = {
    101: { name: 'Java FSE Core', duration: '6 Weeks', trainer: 'Cognizant Mentors' },
    102: { name: 'React Deepskilling', duration: '4 Weeks', trainer: 'Frontend Experts' },
    103: { name: 'Spring Boot & Microservices', duration: '5 Weeks', trainer: 'Backend Team' }
};

function CourseDetail() {
    const { id } = useParams();
    const course = courseData[id];

    if (!course) {
        return <div><h3>Course not found!</h3><Link to="/courses">Back to Courses</Link></div>;
    }

    return (
        <div className="card">
            <h3>{course.name} (ID: {id})</h3>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Trainer:</strong> {course.trainer}</p>
            <Link to="/courses">← Back to All Courses</Link>
        </div>
    );
}

export default CourseDetail;
