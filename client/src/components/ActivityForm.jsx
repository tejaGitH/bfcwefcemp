import React, { useState } from 'react';
import { Form, Button, Alert, Row, Col, FloatingLabel, Card } from 'react-bootstrap';
import axios from 'axios';
import { FaPaperPlane, FaBuilding, FaHandshake, FaUserTie } from 'react-icons/fa';

const GOA_GOVT_BODIES = [
  "Directorate of Industries, Trade and Commerce",
  "Goa IDC (GIDC)",
  "EDC Limited",
  "Goa State Pollution Control Board",
  "Labour Department",
  "Inspectorate of Factories and Boilers",
  "Directorate of Fire and Emergency Services",
  "Town and Country Planning Department",
  "Electricity Department",
  "Public Works Department (PWD)",
  "Goa Investment Promotion Board",
  "Department of Information Technology"
];

const ActivityForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'msme_visit', // visit_govt, visit_agency, visit_private, msme_visit
    govtBody: '',
    msmeName: '',
    assistanceType: '', // financial, capacity_building, regulatory, other
    employeeName: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Map frontend category to backend 'type'
    // Backend expects 'performed' or 'assisted'
    const typeMapping = {
      'msme_visit': 'assisted',
      'visit_govt': 'performed',
      'visit_agency': 'performed',
      'visit_private': 'performed'
    };

    const payload = {
      title: formData.title,
      description: `[${formData.category.toUpperCase()}] ${formData.description} ${formData.govtBody ? '- Body: ' + formData.govtBody : ''} ${formData.assistanceType ? '- Assistance: ' + formData.assistanceType : ''}`,
      type: typeMapping[formData.category] || 'performed',
      msmeName: formData.msmeName,
      employeeName: formData.employeeName,
      date: formData.date
    };

    try {
      await axios.post('http://localhost:5000/api/activities', payload);
      setMessage({ type: 'success', text: 'Activity logged successfully!' });
      setFormData({
        title: '',
        description: '',
        category: 'msme_visit',
        govtBody: '',
        msmeName: '',
        assistanceType: '',
        employeeName: '',
        date: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      setMessage({ type: 'danger', text: 'Error logging activity.' });
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h3><FaUserTie className="me-2"/>Log Daily Activity</h3>
        <p className="text-muted mb-0">Record your visits, interactions, and assistance provided.</p>
      </div>
      
      {message && <Alert variant={message.type} onClose={() => setMessage(null)} dismissible>{message.text}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={8}>
            <FloatingLabel controlId="title" label="Activity Title / Subject">
              <Form.Control type="text" placeholder="Activity Title" name="title" value={formData.title} onChange={handleChange} required />
            </FloatingLabel>
          </Col>
          <Col md={4}>
            <FloatingLabel controlId="date" label="Date">
              <Form.Control type="date" name="date" value={formData.date} onChange={handleChange} />
            </FloatingLabel>
          </Col>

          <Col md={6}>
            <FloatingLabel controlId="category" label="Activity Category">
              <Form.Select name="category" value={formData.category} onChange={handleChange}>
                <option value="visit_govt">Visit to Govt Office</option>
                <option value="visit_agency">Visit to External Agency</option>
                <option value="visit_private">Visit to Private Body</option>
                <option value="msme_visit">MSME Assistance/Visit</option>
              </Form.Select>
            </FloatingLabel>
          </Col>

          {formData.category === 'visit_govt' && (
            <Col md={6}>
              <FloatingLabel controlId="govtBody" label="Select Govt Body">
                <Form.Select name="govtBody" value={formData.govtBody} onChange={handleChange}>
                  <option value="">-- Select Department --</option>
                  {GOA_GOVT_BODIES.map((body, idx) => (
                    <option key={idx} value={body}>{body}</option>
                  ))}
                </Form.Select>
              </FloatingLabel>
            </Col>
          )}

          {(formData.category === 'msme_visit' || formData.category === 'visit_private') && (
            <Col md={6}>
              <FloatingLabel controlId="msmeName" label={formData.category === 'msme_visit' ? "MSME Name" : "Organization Name"}>
                <Form.Control type="text" placeholder="Name" name="msmeName" value={formData.msmeName} onChange={handleChange} />
              </FloatingLabel>
            </Col>
          )}

          <Col md={12}>
             <Card className="bg-light border-0 p-3 mb-3">
               <h6 className="text-muted mb-3"><FaHandshake className="me-2"/>Assistance Details</h6>
               <Row className="g-3">
                 <Col md={6}>
                    <FloatingLabel controlId="assistanceType" label="Type of Assistance">
                      <Form.Select name="assistanceType" value={formData.assistanceType} onChange={handleChange}>
                        <option value="">-- Select Type --</option>
                        <option value="financial">Financial Assistance</option>
                        <option value="capacity_building">Capacity Building / Training</option>
                        <option value="regulatory">Regulatory / Compliance</option>
                        <option value="marketing">Marketing Support</option>
                        <option value="other">Other</option>
                      </Form.Select>
                    </FloatingLabel>
                 </Col>
                 <Col md={12}>
                    <FloatingLabel controlId="description" label="Detailed Description / Remarks">
                      <Form.Control as="textarea" placeholder="Description" style={{ height: '100px' }} name="description" value={formData.description} onChange={handleChange} required />
                    </FloatingLabel>
                 </Col>
               </Row>
             </Card>
          </Col>

          <Col md={12}>
            <FloatingLabel controlId="employeeName" label="Logged By (Employee Name)">
              <Form.Control type="text" placeholder="Employee Name" name="employeeName" value={formData.employeeName} onChange={handleChange} required />
            </FloatingLabel>
          </Col>
        </Row>

        <div className="d-grid gap-2 mt-4">
          <Button variant="primary" size="lg" type="submit" className="shadow-sm">
            <FaPaperPlane className="me-2" /> Submit Activity Report
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default ActivityForm;
