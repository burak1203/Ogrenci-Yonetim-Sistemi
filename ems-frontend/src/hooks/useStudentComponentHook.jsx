import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { listDepartments } from "../services/DepartmentService";
import {
  updateStudent,
  createStudent,
  getStudentById,
} from "../services/StudentService";

const useStudentComponentHook = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [departments, setDepartments] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  const fetchDepartment = async () => {
    const response = await listDepartments();
    setDepartments(response.data);
  };

  useEffect(() => {
    fetchDepartment();
  }, []);

  const saveOrUpdateStudent = async (e) => {
    e.preventDefault();

    const student = { firstName, lastName, email, departmentId };

    if (firstName && lastName && email) {
      try {
        if (id) {
          await updateStudent(id, student);
          toast.info("Öğrenci başarıyla güncellendi!");
          navigate("/students");
        } else {
          await createStudent(student);
          toast.success("Öğrenci başarıyla eklendi!");
          navigate("/students");
        }
      } catch (error) {
        toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
        console.error("Error saving/updating student:", error);
      }
    } else {
      toast.error("Lütfen tüm alanları doldurun!");
    }
  };

  const getStudentData = async (studentId) => {
    const response = await getStudentById(studentId);
    const student = response.data;
    setFirstName(student.firstName);
    setLastName(student.lastName);
    setEmail(student.email);
    setDepartmentId(student.departmentId);
  };

  useEffect(() => {
    if (id) {
      setTitle("Öğrenciyi Güncelle");
      getStudentData(id);
    } else {
      setTitle("Öğrenci Ekle");
    }
  }, [id]);

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    departmentId,
    setDepartmentId,
    departments,
    saveOrUpdateStudent,
    title,
  };
};

export default useStudentComponentHook;
