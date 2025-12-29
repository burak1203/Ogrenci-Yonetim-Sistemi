import ButtonLink from "./ButtonLink";
import useListStudentComponentHook from "../hooks/useListStudentComponentHook";

const ListStudentComponent = () => {
  const { students, getDepartmentName, updateStudent, deleteStudentById } =
    useListStudentComponentHook();

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="page-title m-0">Öğrenci Listesi</h2>
        <ButtonLink text="+ Öğrenci Ekle" toAction="/add-student" />
      </div>

      <div className="card shadow-custom">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="bg-light">
                <tr>
                  <th scope="col" className="ps-4 py-3">Ad</th>
                  <th scope="col" className="py-3">Soyad</th>
                  <th scope="col" className="py-3">E-posta</th>
                  <th scope="col" className="py-3">Bölüm</th>
                  <th scope="col" className="text-center py-3">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {students.map((item) => {
                  return (
                    <tr key={item.id}>
                      <td className="ps-4">{item.firstName}</td>
                      <td>{item.lastName}</td>
                      <td>{item.email}</td>
                      <td>
                        <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                          {getDepartmentName(item.departmentId)}
                        </span>
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-info me-2 rounded-circle shadow-sm"
                          onClick={() => updateStudent(item.id)}
                          title="Güncelle"
                        >
                          <i className="bi bi-pencil-fill"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger rounded-circle shadow-sm"
                          onClick={() => deleteStudentById(item.id)}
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

export default ListStudentComponent;
