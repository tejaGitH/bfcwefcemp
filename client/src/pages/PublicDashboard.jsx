import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, ListGroup } from 'react-bootstrap';
import axios from 'axios';

const PublicDashboard = () => {
  const [activities, setActivities] = useState([]);
  const [events, setEvents] = useState([]);
  const [stories, setStories] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const activitiesRes = await axios.get('http://localhost:5000/api/activities');
        setActivities(activitiesRes.data);

        const eventsRes = await axios.get('http://localhost:5000/api/events');
        setEvents(eventsRes.data);

        const storiesRes = await axios.get('http://localhost:5000/api/success-stories');
        setStories(storiesRes.data);

        const resourcesRes = await axios.get('http://localhost:5000/api/resources');
        setResources(resourcesRes.data);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Container className="mt-4">
      <div className="text-center mb-5">
        <h1>BFC Public Dashboard</h1>
        <p className="lead">Overview of our activities, upcoming events, and success stories.</p>
      </div>

      <Row className="mb-4">
        <Col md={6}>
          <h3>Recent Activities</h3>
          <ListGroup variant="flush">
            {activities.slice(0, 5).map(activity => (
              <ListGroup.Item key={activity._id}>
                <strong>{activity.title}</strong> <Badge bg={activity.type === 'performed' ? 'primary' : 'info'}>{activity.type}</Badge>
                <br />
                <small className="text-muted">{new Date(activity.date).toLocaleDateString()} - {activity.msmeName}</small>
                <p className="mb-0">{activity.description}</p>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
        <Col md={6}>
          <h3>Upcoming Events</h3>
          {events.filter(e => e.status === 'upcoming').map(event => (
            <Card key={event._id} className="mb-3">
              <Card.Body>
                <Card.Title>{event.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{new Date(event.date).toLocaleDateString()} | {event.location}</Card.Subtitle>
                <Card.Text>{event.description}</Card.Text>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <h3>Success Stories</h3>
          <Row xs={1} md={3} className="g-4">
            {stories.map(story => (
              <Col key={story._id}>
                <Card>
                  {story.imagePath && <Card.Img variant="top" src={`http://localhost:5000/${story.imagePath}`} />}
                  <Card.Body>
                    <Card.Title>{story.title}</Card.Title>
                    <Card.Text>{story.description}</Card.Text>
                    <footer className="blockquote-footer">{story.msmeName}</footer>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
      
      <Row className="mb-4">
        <Col>
          <h3>Resources & Tools</h3>
          <ListGroup>
            {resources.map(resource => (
              <ListGroup.Item key={resource._id} action href={`http://localhost:5000/${resource.filePath}`} target="_blank">
                {resource.title} <Badge bg="secondary">{resource.type}</Badge>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
};

export default PublicDashboard;
