import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  listDepartments,
  deleteDepartment,
} from "../services/DepartmentService";
import { toast } from "react-toastify";

const useListDepartmentComponentHook = () => {
  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();

  const getDepartments = async () => {
    try {
      const response = await listDepartments();
      setDepartments(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateDepartment = (id) => {
    navigate(`/edit-department/${id}`);
  };

  const removeDepartment = async (id) => {
    try {
      await deleteDepartment(id);
      toast.success("Departman başarıyla silindi!");
      getDepartments();
    } catch (error) {
      console.error(error);
      if (error.response && error.response.status === 500) {
        toast.error("Bu departmana kayıtlı öğrenciler olduğu için silinemez!");
      } else {
        toast.error("Departman silinirken bir hata oluştu.");
      }
    }
  };

  useEffect(() => {
    getDepartments();
  }, []);

  return {
    departments,
    getDepartments,
    updateDepartment,
    removeDepartment,
  };
};

export default useListDepartmentComponentHook;
