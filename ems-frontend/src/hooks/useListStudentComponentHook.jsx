import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { listStudents, deleteStudent } from "../services/StudentService";
import { listDepartments } from "../services/DepartmentService";

const useListStudentComponentHook = () => {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const response = await listStudents();
      setStudents(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchDepartments = async () => {
    const response = await listDepartments();
    setDepartments(response.data);
  };

  useEffect(() => {
    fetchStudents();
    fetchDepartments();
  }, []);

  const getDepartmentName = (departmentId) => {
    const department = departments.find((dept) => dept.id === departmentId);
    return department ? department.departmentName : "Bilinmeyen Departman";
  };

  const updateStudent = (id) => {
    navigate(`/edit-student/${id}`);
  };

  const deleteStudentById = async (id) => {
    try {
      await deleteStudent(id);
      toast.success("Öğrenci başarıyla silindi!");
      fetchStudents();
    } catch (error) {
      console.error(error);
      toast.error("Öğrenci silinirken bir hata oluştu.");
    }
  };

  return {
    students,
    departments,
    fetchStudents,
    fetchDepartments,
    getDepartmentName,
    updateStudent,
    deleteStudentById,
  };
};

export default useListStudentComponentHook;
