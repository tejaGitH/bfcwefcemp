import React, { useState } from 'react';
import { Form, Button, Alert, Row, Col, FloatingLabel } from 'react-bootstrap';
import axios from 'axios';
import { FaCloudUploadAlt } from 'react-icons/fa';

const ResourceForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('template');
  const [file, setFile] = useState(null);
  const [uploadedBy, setUploadedBy] = useState('');
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('type', type);
    formData.append('file', file);
    formData.append('uploadedBy', uploadedBy);

    try {
      await axios.post('http://localhost:5000/api/resources', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: 'Resource uploaded successfully!' });
      setTitle('');
      setDescription('');
      setFile(null);
      setUploadedBy('');
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error uploading resource.' });
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h3>📂 Upload Resources</h3>
        <p className="text-muted mb-0">Share templates, PPTs, and tools with the team.</p>
      </div>

      {message && <Alert variant={message.type} onClose={() => setMessage(null)} dismissible>{message.text}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={8}>
            <FloatingLabel controlId="title" label="Resource Title" className="mb-3">
              <Form.Control type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </FloatingLabel>
          </Col>
          <Col md={4}>
            <FloatingLabel controlId="type" label="Resource Type" className="mb-3">
              <Form.Select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="template">Template (Doc/Excel)</option>
                <option value="ppt">Presentation (PPT)</option>
                <option value="tool">Software Tool</option>
                <option value="other">Other</option>
              </Form.Select>
            </FloatingLabel>
          </Col>
        </Row>

        <FloatingLabel controlId="description" label="Description" className="mb-3">
          <Form.Control as="textarea" placeholder="Description" style={{ height: '100px' }} value={description} onChange={(e) => setDescription(e.target.value)} />
        </FloatingLabel>

        <Form.Group className="mb-3">
          <Form.Label>Select File</Form.Label>
          <Form.Control type="file" onChange={(e) => setFile(e.target.files[0])} required />
        </Form.Group>

        <FloatingLabel controlId="uploadedBy" label="Uploaded By (Name)" className="mb-3">
          <Form.Control type="text" placeholder="Your Name" value={uploadedBy} onChange={(e) => setUploadedBy(e.target.value)} />
        </FloatingLabel>

        <div className="d-grid gap-2">
          <Button variant="primary" size="lg" type="submit" className="shadow-sm">
            <FaCloudUploadAlt className="me-2" /> Upload Resource
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default ResourceForm;
