import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Button, Navbar, Nav, Form, InputGroup } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { FaSignOutAlt, FaTasks, FaUser, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { tasksAPI } from '../utils/api';
import './Dashboard.css';

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    filterTasks();
  }, [tasks, searchTerm, filterPriority, filterStatus]);

  const fetchTasks = async () => {
    try {
      const response = await tasksAPI.getAllTasks();
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    }
  };

  const filterTasks = () => {
    let filtered = [...tasks];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Priority filter
    if (filterPriority !== 'all') {
      filtered = filtered.filter((task) => task.priority === filterPriority);
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((task) => task.status === filterStatus);
    }

    setFilteredTasks(filtered);
  };

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      await tasksAPI.updateTaskStatus(taskId, newStatus);
      toast.success('Task status updated successfully');
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task status');
    }
  };

  const getPriorityClass = (priority) => {
    const classes = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high',
    };
    return classes[priority] || 'priority-medium';
  };

  const getStatusClass = (status) => {
    const classes = {
      pending: 'status-pending',
      'in-progress': 'status-in-progress',
      completed: 'status-completed',
    };
    return classes[status] || 'status-pending';
  };

  const getTasksByStatus = (status) => {
    return filteredTasks.filter((task) => task.status === status);
  };

  return (
    <div className="dashboard-container">
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container fluid>
          <Navbar.Brand>
            <FaTasks className="me-2" />
            Task Scheduler - User Dashboard
          </Navbar.Brand>
          <Nav className="ms-auto">
            <div className="d-flex align-items-center text-white me-3">
              <FaUser className="me-2" />
              {user?.username}
            </div>
            <Button variant="outline-light" onClick={handleLogout}>
              <FaSignOutAlt className="me-2" />
              Logout
            </Button>
          </Nav>
        </Container>
      </Navbar>

      <Container fluid>
        <Row className="mb-4">
          <Col md={3}>
            <Card className="stat-card glass-effect fade-in">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Total Tasks</h6>
                    <h2 className="mb-0">{filteredTasks.length}</h2>
                  </div>
                  <div className="stat-icon stat-icon-primary">
                    <FaTasks />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="stat-card glass-effect fade-in">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Pending</h6>
                    <h2 className="mb-0">{getTasksByStatus('pending').length}</h2>
                  </div>
                  <div className="stat-icon stat-icon-warning">
                    <FaTasks />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="stat-card glass-effect fade-in">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">In Progress</h6>
                    <h2 className="mb-0">{getTasksByStatus('in-progress').length}</h2>
                  </div>
                  <div className="stat-icon stat-icon-info">
                    <FaTasks />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="stat-card glass-effect fade-in">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Completed</h6>
                    <h2 className="mb-0">{getTasksByStatus('completed').length}</h2>
                  </div>
                  <div className="stat-icon stat-icon-success">
                    <FaTasks />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="glass-effect mb-4">
          <Card.Header>
            <h5 className="mb-3">Filter Tasks</h5>
            <Row>
              <Col md={6}>
                <InputGroup className="mb-2">
                  <InputGroup.Text>
                    <FaSearch />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col md={3}>
                <Form.Select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                >
                  <option value="all">All Priorities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </Form.Select>
              </Col>
            </Row>
          </Card.Header>
        </Card>

        <Row>
          <Col md={4}>
            <h5 className="mb-3">
              <span className="status-pending">Pending</span>
            </h5>
            {getTasksByStatus('pending').map((task) => (
              <Card key={task._id} className="task-card mb-3 fade-in card-hover">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="mb-0">{task.title}</h6>
                    <span className={getPriorityClass(task.priority)}>
                      {task.priority}
                    </span>
                  </div>
                  {task.description && (
                    <p className="text-muted small mb-2">{task.description}</p>
                  )}
                  {task.dueDate && (
                    <div className="text-muted mb-2">
                      <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                    </div>
                  )}
                  <div className="d-grid">
                    <Button
                      size="sm"
                      variant="warning"
                      onClick={() => handleStatusUpdate(task._id, 'in-progress')}
                    >
                      Start Working
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
            {getTasksByStatus('pending').length === 0 && (
              <Card className="glass-effect">
                <Card.Body className="text-center text-muted">
                  No pending tasks
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col md={4}>
            <h5 className="mb-3">
              <span className="status-in-progress">In Progress</span>
            </h5>
            {getTasksByStatus('in-progress').map((task) => (
              <Card key={task._id} className="task-card mb-3 fade-in card-hover">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="mb-0">{task.title}</h6>
                    <span className={getPriorityClass(task.priority)}>
                      {task.priority}
                    </span>
                  </div>
                  {task.description && (
                    <p className="text-muted small mb-2">{task.description}</p>
                  )}
                  {task.dueDate && (
                    <div className="text-muted mb-2">
                      <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                    </div>
                  )}
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleStatusUpdate(task._id, 'pending')}
                      className="flex-fill"
                    >
                      Move to Pending
                    </Button>
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleStatusUpdate(task._id, 'completed')}
                      className="flex-fill"
                    >
                      Mark Complete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
            {getTasksByStatus('in-progress').length === 0 && (
              <Card className="glass-effect">
                <Card.Body className="text-center text-muted">
                  No tasks in progress
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col md={4}>
            <h5 className="mb-3">
              <span className="status-completed">Completed</span>
            </h5>
            {getTasksByStatus('completed').map((task) => (
              <Card key={task._id} className="task-card mb-3 fade-in card-hover">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="mb-0 text-decoration-line-through">{task.title}</h6>
                    <span className={getPriorityClass(task.priority)}>
                      {task.priority}
                    </span>
                  </div>
                  {task.description && (
                    <p className="text-muted small mb-2">{task.description}</p>
                  )}
                  {task.dueDate && (
                    <div className="text-muted mb-2">
                      <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                    </div>
                  )}
                  <div className="d-grid">
                    <Button
                      size="sm"
                      variant="outline-warning"
                      onClick={() => handleStatusUpdate(task._id, 'in-progress')}
                    >
                      Reopen Task
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
            {getTasksByStatus('completed').length === 0 && (
              <Card className="glass-effect">
                <Card.Body className="text-center text-muted">
                  No completed tasks
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default UserDashboard;
