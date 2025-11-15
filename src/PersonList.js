import React, { Component } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button, Container } from 'react-bootstrap';
import './PersonList.css';

class PersonList extends Component {
  state = {
    persons: []
  };

  componentDidMount() {
    axios.get('https://randomuser.me/api/?results=10')
      .then(res => {
        console.log(res.data);
        const persons = res.data.results;
        this.setState({ persons });
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }

  render() {
    return (
      <Container>
        <div className="header">
          <h1>User List</h1>
        </div>
        
        {this.state.persons.map((person, index) => (
          <Card key={index} className="user-card">
            <Card.Body>
              <div className="user-header">
                <span className="user-title">
                  {person.name.title} {person.name.first} {person.name.last} - {person.login.uuid}
                </span>
              </div>
              
              <div className="user-content">
                <div className="user-image-section">
                  <img 
                    src={person.picture.large} 
                    alt={`${person.name.first} ${person.name.last}`}
                    className="user-image"
                  />
                  <Button variant="primary" className="details-btn">Details</Button>
                </div>
                
                <div className="user-info">
                  <div className="info-row">
                    <span className="info-label">User Name:</span>
                    <span className="info-value">{person.login.username}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Gender:</span>
                    <span className="info-value">{person.gender.toUpperCase()}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Time Zone Description:</span>
                    <span className="info-value">{person.location.timezone.description}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Address:</span>
                    <span className="info-value">
                      {person.location.street.number} {person.location.street.name}, {person.location.city}, {person.location.state}, {person.location.country} - {person.location.postcode}
                    </span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Email:</span>
                    <span className="info-value">{person.email}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Birth Date and Age:</span>
                    <span className="info-value">{person.dob.date} ({person.dob.age})</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Register Date:</span>
                    <span className="info-value">{person.registered.date}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Phone#:</span>
                    <span className="info-value">{person.phone}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Cell#:</span>
                    <span className="info-value">{person.cell}</span>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))}
      </Container>
    );
  }
}

export default PersonList;