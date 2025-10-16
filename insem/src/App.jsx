import React from 'react';
import './App.css'; // Import CSS

// UserCard component
const UserCard = ({ name, age, bio }) => {
  return (
    <div className="card-container">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>{bio}</p>
    </div>
  );
};

function App() {
  return (
    <div>
      <h2 className="title">User Profile</h2>
      <UserCard
        name="John Doe"
        age={30}
        bio="A software developer with a passion for learning new technologies."
      />
    </div>
  );
}

export default App;
