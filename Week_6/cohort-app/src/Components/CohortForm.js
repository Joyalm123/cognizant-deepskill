import React, { useState } from 'react';

function CohortForm() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        track: 'Java FSE',
        startDate: ''
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        let tempErrors = {};
        if (!formData.fullName.trim()) {
            tempErrors.fullName = 'Full Name is required';
        }
        if (!formData.email.trim()) {
            tempErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            tempErrors.email = 'Invalid email address';
        }
        if (!formData.startDate) {
            tempErrors.startDate = 'Start Date is required';
        }
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setSubmitted(true);
        } else {
            setSubmitted(false);
        }
    };

    return (
        <div className="form-container">
            <h2>Cohort Registration Form</h2>
            {submitted && <div className="success-msg">Registration Successful!</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full Name:</label>
                    <input 
                        type="text" 
                        name="fullName" 
                        value={formData.fullName} 
                        onChange={handleChange} 
                    />
                    {errors.fullName && <span className="error">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                    <label>Email Address:</label>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                    />
                    {errors.email && <span className="error">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label>Select Track:</label>
                    <select name="track" value={formData.track} onChange={handleChange}>
                        <option value="Java FSE">Java FSE</option>
                        <option value="React Deepskilling">React Deepskilling</option>
                        <option value="Cloud Native">Cloud Native</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Start Date:</label>
                    <input 
                        type="date" 
                        name="startDate" 
                        value={formData.startDate} 
                        onChange={handleChange} 
                    />
                    {errors.startDate && <span className="error">{errors.startDate}</span>}
                </div>

                <button type="submit">Register Cohort</button>
            </form>
        </div>
    );
}

export default CohortForm;
