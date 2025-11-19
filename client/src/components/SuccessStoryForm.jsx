import React, { useState } from 'react';
import { Form, Button, Alert, Row, Col, FloatingLabel } from 'react-bootstrap';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';

const SuccessStoryForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [msmeName, setMsmeName] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('msmeName', msmeName);
    if (image) formData.append('image', image);

    try {
      await axios.post('http://localhost:5000/api/success-stories', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: 'Success story added!' });
      setTitle('');
      setDescription('');
      setMsmeName('');
      setImage(null);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error adding success story.' });
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h3>🏆 Add Success Story</h3>
        <p className="text-muted mb-0">Highlight achievements and successful interventions.</p>
      </div>

      {message && <Alert variant={message.type} onClose={() => setMessage(null)} dismissible>{message.text}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={8}>
            <FloatingLabel controlId="title" label="Story Title" className="mb-3">
              <Form.Control type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </FloatingLabel>
          </Col>
          <Col md={4}>
            <FloatingLabel controlId="msmeName" label="Beneficiary MSME" className="mb-3">
              <Form.Control type="text" placeholder="MSME Name" value={msmeName} onChange={(e) => setMsmeName(e.target.value)} />
            </FloatingLabel>
          </Col>
        </Row>

        <FloatingLabel controlId="description" label="Success Story Details" className="mb-3">
          <Form.Control as="textarea" placeholder="Description" style={{ height: '150px' }} value={description} onChange={(e) => setDescription(e.target.value)} required />
        </FloatingLabel>

        <Form.Group className="mb-3">
          <Form.Label>Upload Image (Optional)</Form.Label>
          <Form.Control type="file" onChange={(e) => setImage(e.target.files[0])} />
        </Form.Group>

        <div className="d-grid gap-2">
          <Button variant="primary" size="lg" type="submit" className="shadow-sm">
            <FaStar className="me-2" /> Publish Story
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default SuccessStoryForm;
