import React from 'react';

const ProfileProps = ({ username }) => {
    return (
        <div>
            <h2>Profile props Component</h2>
            <h4>Welcome ,{username}</h4>
        </div>
    );
};

export default ProfileProps;