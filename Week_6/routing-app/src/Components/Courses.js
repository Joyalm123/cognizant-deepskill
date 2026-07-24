import React from 'react';
import { Link } from 'react-router-dom';

function Courses() {
    const courses = [
        { id: 101, title: 'Java FSE Core' },
        { id: 102, title: 'React Deepskilling' },
        { id: 103, title: 'Spring Boot & Microservices' }
    ];

    return (
        <div>
            <h2>Available Courses</h2>
            <ul className="course-list">
                {courses.map(c => (
                    <li key={c.id}>
                        <Link to={`/courses/${c.id}`}>{c.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Courses;
