import React, { useState } from 'react';

function SignUpForm() {
    const [userData, setUserData] = useState({
        firstName: '',
        lastName: '',
        birthDate: '',
        email: ''
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUserData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch('http://localhost:5001/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            const data = await response.json();
            alert(data.message);
        } catch (error) {
            alert('Failed to create account: ' + error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={userData.firstName}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={userData.lastName}
                onChange={handleChange}
                required
            />
            <input
                type="date"
                name="birthDate"
                value={userData.birthDate}
                onChange={handleChange}
                required
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={userData.email}
                onChange={handleChange}
                required
            />
            <button type="submit">Sign Up</button>
        </form>
    );
}

export default SignUpForm;