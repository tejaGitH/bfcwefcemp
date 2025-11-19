import React, { useState } from 'react';
import { Form, Button, Alert, Row, Col, FloatingLabel } from 'react-bootstrap';
import axios from 'axios';
import { FaCalendarPlus } from 'react-icons/fa';

const EventForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    status: 'upcoming'
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/events', formData);
      setMessage({ type: 'success', text: 'Event created successfully!' });
      setFormData({
        title: '',
        description: '',
        date: '',
        location: '',
        status: 'upcoming'
      });
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error creating event.' });
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h3>📅 Create New Event</h3>
        <p className="text-muted mb-0">Schedule upcoming workshops, seminars, or meetings.</p>
      </div>

      {message && <Alert variant={message.type} onClose={() => setMessage(null)} dismissible>{message.text}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={8}>
            <FloatingLabel controlId="title" label="Event Title" className="mb-3">
              <Form.Control type="text" placeholder="Event Title" name="title" value={formData.title} onChange={handleChange} required />
            </FloatingLabel>
          </Col>
          <Col md={4}>
            <FloatingLabel controlId="date" label="Event Date" className="mb-3">
              <Form.Control type="date" name="date" value={formData.date} onChange={handleChange} required />
            </FloatingLabel>
          </Col>
        </Row>

        <FloatingLabel controlId="description" label="Event Description" className="mb-3">
          <Form.Control as="textarea" placeholder="Description" style={{ height: '100px' }} name="description" value={formData.description} onChange={handleChange} required />
        </FloatingLabel>

        <Row>
          <Col md={6}>
            <FloatingLabel controlId="location" label="Location / Venue" className="mb-3">
              <Form.Control type="text" placeholder="Location" name="location" value={formData.location} onChange={handleChange} />
            </FloatingLabel>
          </Col>
          <Col md={6}>
            <FloatingLabel controlId="status" label="Status" className="mb-3">
              <Form.Select name="status" value={formData.status} onChange={handleChange}>
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
              </Form.Select>
            </FloatingLabel>
          </Col>
        </Row>

        <div className="d-grid gap-2">
          <Button variant="primary" size="lg" type="submit" className="shadow-sm">
            <FaCalendarPlus className="me-2" /> Create Event
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default EventForm;
