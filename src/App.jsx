import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { Container, Form, Button, Row, Col, Card, ToggleButton, ToggleButtonGroup } from 'react-bootstrap';

export default function App() {
  const [dataApi, setDataApi] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? 'bg-dark text-white' : 'bg-light text-dark';
  }, [darkMode]);

  async function sendData(values) {
    if (editTask) {
      await axios.put(`https://675dcce663b05ed07978dcc9.mockapi.io/To-Do-List/${editTask.id}`, values);
      setEditTask(null);
    } else {
      await axios.post('https://675dcce663b05ed07978dcc9.mockapi.io/To-Do-List', values);
    }
    getData();
  }

  async function deleteTask(id) {
    await axios.delete(`https://675dcce663b05ed07978dcc9.mockapi.io/To-Do-List/${id}`);
    getData();
  }

  async function getData() {
    let { data } = await axios.get('https://675dcce663b05ed07978dcc9.mockapi.io/To-Do-List');
    setDataApi(data);
  }

  useEffect(() => {
    getData();
  }, []);

  function submitForm(values, { resetForm }) {
    sendData(values);
    resetForm();
  }

  const formik = useFormik({
    initialValues: { task: '' },
    validationSchema: Yup.object({
      task: Yup.string().required('Task is required').min(3, 'Task must be at least 3 characters'),
    }),
    onSubmit: submitForm,
  });

  function handleEdit(task) {
    formik.setValues({ task: task.task });
    setEditTask(task);
  }

  return (
    <div className={darkMode ? 'bg-dark text-white' : 'bg-light text-dark'} style={{ minHeight: '100vh', paddingTop: '20px' }}>
      <Container className={`shadow-lg p-4 ${darkMode ? 'bg-secondary text-white' : 'bg-light text-dark'}`}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-center">To-Do List</h2>
          <ToggleButtonGroup type="radio" name="theme" defaultValue={false}>
            <ToggleButton id="light-mode" value={false} variant="light" onClick={() => setDarkMode(false)}>
              Light Mode
            </ToggleButton>
            <ToggleButton id="dark-mode" value={true} variant="dark" onClick={() => setDarkMode(true)}>
              Dark Mode
            </ToggleButton>
          </ToggleButtonGroup>
        </div>

        <Form onSubmit={formik.handleSubmit} className="mb-4">
          <Form.Group className="mb-3">
            <Form.Label>Task</Form.Label>
            <Form.Control
              type="text"
              name="task"
              value={formik.values.task}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter your task"
            />
            {formik.touched.task && formik.errors.task ? (
              <div className="text-danger">{formik.errors.task}</div>
            ) : null}
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100">
            {editTask ? 'Update Task' : 'Add Task'}
          </Button>
        </Form>

        <Row>
          {dataApi.map((item) => (
            <Col key={item.id} md={6} lg={4} className="mb-3">
              <Card className={`p-3 shadow-sm ${darkMode ? 'bg-dark text-white' : ''}`}>
                <Card.Body className="d-flex justify-content-between align-items-center">
                  <Card.Text className="mb-0">{item.task}</Card.Text>
                  <div>
                    <Button variant="warning" className="me-2" onClick={() => handleEdit(item)}>
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => deleteTask(item.id)}>
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
