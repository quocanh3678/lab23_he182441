import React, {
  useState,
  useEffect,
  useReducer,
  useRef,
  useMemo,
  useCallback,
} from "react";

import { Container, Form, Button, Table } from "react-bootstrap";
import { FaMoon, FaSun } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { initialAttendances } from "./data";

// ==================== LOCAL STORAGE ====================

function useLocalStorage(key, initialValue) {
  const getValue = () => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : initialValue;
  };

  const saveValue = useCallback((value) => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key]);

  return [getValue, saveValue];
}

// ==================== REDUCER ====================

function classReducer(state, action) {
  switch (action.type) {

    case "DELETE":
      return state.filter((item) => item.id !== action.payload);

    case "RESET":
      return 0;

    default:
      return state;
  }
}

// ==================== APP ====================

export default function App() {
  const [getValue, saveValue] = useLocalStorage("classes", initialAttendances);
  const [classes, dispatch] = useReducer(classReducer, [], getValue);
  const [count, dispatchCount] = useReducer(initialAttendances, 0);
  const [darkMode, setDarkMode] = useState(false);
  const [status, setStatus] = useState('all')
  const filterClasses = initialAttendances.filter((item) => {
    const matchStatus = status === 'all' || item.status.toLowerCase() === status
  })
  // useRef - Uncontrolled Form
  const nameRef = useRef();

  // Lưu dữ liệu vào localStorage
  useEffect(() => {
    saveValue(classes);
  }, [classes, saveValue]);

  // ==================== DELETE ====================
  const handleDelete = useCallback((id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      dispatch({ type: "DELETE", payload: id });
    }
  }, []);
  const a = classes.map((s) => (s.status === 'PRESENT'))
  // ==================== UI ====================
  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#222" : "white",
        color: darkMode ? "white" : "black",
      }}
    >
      <Container className="py-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Hệ thống quản lí điểm danh lớp học</h2>

          <Button
            variant={darkMode ? "light" : "outline-dark"}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </Button>
        </div>

        {/* FORM */}
        <Form className="mb-4">
          <div className="d-flex gap-2">
            <Form.Control
              ref={nameRef}
              placeholder="Tim kiem theo ten sinh vien"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="form-select"
              style={{ width: '100%', height: '42px' }}>
              <option value="all">Tat Ca Trang Thai</option>
              <option value="PRESENT">PRESENT</option>
              <option value="ABSENT">ABSENT</option>
            </select>

            <Button
              variant="secondary"
              onClick={() =>
                dispatchCount({
                  type: "RESET",
                })
              }
            >
              Reset
            </Button>
          </div>
        </Form>

        {/* TOTAL */}
        <p>
          Tổng số bản ghi: <b>{classes.length}</b>
          Có mặt: <b>{a.length}</b>
          Vắng mặt: <b>{classes.length}</b>
        </p>

        {/* TABLE */}
        <Table bordered hover variant={darkMode ? "dark" : ""}>
          <thead>
            <tr>
              <th>STT</th>
              <th>Ma Lop</th>
              <th>Ten Sinh Vien</th>
              <th>Ngay</th>
              <th>Trang Thai</th>
              <th>Thao Tac</th>
            </tr>
          </thead>

          <tbody>
            {classes.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.classId}</td>
                <td>{item.name}</td>
                <td>{item.date}</td>
                <td>
                  <span style={{ backgroundColor: item.status === "PRESENT" ? "green" : "red" }}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Xoa
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

      </Container>
    </div>
  );
}