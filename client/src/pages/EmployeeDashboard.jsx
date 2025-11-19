import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaChartLine, FaCalendarAlt, FaFolderOpen, FaTrophy, FaUserTie, FaHome, FaSignOutAlt } from 'react-icons/fa';
import ActivityForm from '../components/ActivityForm';
import EventForm from '../components/EventForm';
import ResourceForm from '../components/ResourceForm';
import SuccessStoryForm from '../components/SuccessStoryForm';

const EmployeeDashboard = () => {
  const [activeTab, setActiveTab] = useState('activities');

  const renderContent = () => {
    switch(activeTab) {
      case 'activities': return <ActivityForm />;
      case 'events': return <EventForm />;
      case 'resources': return <ResourceForm />;
      case 'stories': return <SuccessStoryForm />;
      default: return <ActivityForm />;
    }
  };

  const menuItems = [
    { id: 'activities', label: 'Log Activities', icon: <FaChartLine />, color: '#ff6b6b' },
    { id: 'events', label: 'Manage Events', icon: <FaCalendarAlt />, color: '#4ecdc4' },
    { id: 'resources', label: 'Upload Resources', icon: <FaFolderOpen />, color: '#45b7d1' },
    { id: 'stories', label: 'Success Stories', icon: <FaTrophy />, color: '#f7b731' },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <div className="sidebar">
        {/* Brand removed as requested */}
        
        <div className="sidebar-nav flex-grow-1 mt-4">
          {menuItems.map(item => (
            <div 
              key={item.id}
              className={`nav-item-custom ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              style={{ 
                borderLeft: activeTab === item.id ? `5px solid ${item.color}` : '5px solid transparent',
                background: activeTab === item.id ? 'rgba(255,255,255,0.1)' : 'transparent'
              }}
            >
              <span style={{ color: item.color, fontSize: '1.2rem' }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="sidebar-footer mt-auto pt-4 pb-4 border-top border-secondary">
          <Link to="/" className="nav-item-custom text-white text-decoration-none">
            <FaHome />
            <span>Public Dashboard</span>
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        <Container fluid>
          <Row>
            <Col lg={12}>
              {renderContent()}
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
