import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getDepartmentById,
  createDepartment,
  updateDeparment,
} from "../services/DepartmentService";

const useDepartmentComponentHook = () => {
  const [departmentName, setDepartmentName] = useState("");
  const [departmentDescription, setDepartmentDescription] = useState("");
  const [title, setTitle] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  const getDepartment = async (id) => {
    const response = await getDepartmentById(id);
    const department = response.data;
    setDepartmentName(department.departmentName);
    setDepartmentDescription(department.departmentDescription);
  };

  useEffect(() => {
    if (id) {
      setTitle("Departmanı Güncelle");
      getDepartment(id);
    } else {
      setTitle("Departman Ekle");
    }
  }, [id]);

  const saveOrUpdateDepartment = async (e) => {
    e.preventDefault();
    const department = { departmentName, departmentDescription };
    if (departmentName && departmentDescription) {
      if (id) {
        await updateDeparment(id, department);
        toast.info("Departman başarıyla güncellendi!");
        navigate("/departments");
        return;
      }
      await createDepartment(department);
      toast.success("Departman başarıyla eklendi!");
      navigate("/departments");
    } else {
      toast.error("Lütfen tüm alanları doldurun!");
    }
  };

  return {
    departmentName,
    setDepartmentName,
    departmentDescription,
    setDepartmentDescription,
    title,
    saveOrUpdateDepartment,
  };
};

export default useDepartmentComponentHook;
