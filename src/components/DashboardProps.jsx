import React from 'react';
import ProfileProps from './ProfileProps';

const DashboardProps = ({ username }) => {
    return (
        <div>
            <h1>Dashboard Props</h1>
            <ProfileProps username={username} />
        </div>
    );
};

export default DashboardProps;