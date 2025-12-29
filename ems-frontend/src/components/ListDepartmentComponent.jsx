import ButtonLink from "./ButtonLink";
import useListDepartmentComponentHook from "../hooks/useListDepartmentComponentHook";

const ListDepartmentComponent = () => {
  const { departments, updateDepartment, removeDepartment } =
    useListDepartmentComponentHook();

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="page-title m-0">Departman Listesi</h2>
        <ButtonLink text="+ Departman Ekle" toAction="/add-department" />
      </div>

      <div className="card shadow-custom">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="bg-light">
                <tr>
                  <th scope="col" className="ps-4 py-3">Departman Adı</th>
                  <th scope="col" className="py-3">Departman Açıklaması</th>
                  <th scope="col" className="text-center py-3">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((item) => {
                  return (
                    <tr key={item.id}>
                      <td className="ps-4 fw-bold text-primary">{item.departmentName}</td>
                      <td>{item.departmentDescription}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-info me-2 rounded-circle shadow-sm"
                          onClick={() => updateDepartment(item.id)}
                          title="Güncelle"
                        >
                          <i className="bi bi-pencil-fill"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger rounded-circle shadow-sm"
                          onClick={() => removeDepartment(item.id)}
                          title="Sil"
                        >
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListDepartmentComponent;
