import ButtonLink from "./ButtonLink";
import useDepartmentComponentHook from "../hooks/useDepartmentComponentHook";

const DepartmentComponent = () => {
  const {
    departmentName,
    setDepartmentName,
    departmentDescription,
    setDepartmentDescription,
    title,
    saveOrUpdateDepartment,
  } = useDepartmentComponentHook();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="mb-3">
            <ButtonLink text="← Geri Dön" toAction="/departments" />
          </div>
          <div className="card shadow-custom">
            <div className="card-header">
              <h2 className="text-center m-0 text-primary">{title}</h2>
            </div>
            <div className="card-body">
              <form>
                <div className="form-group mb-3">
                  <label className="form-label">Departman Adı: </label>
                  <input
                    type="text"
                    name="departmentName"
                    placeholder="Departman adını giriniz"
                    className="form-control"
                    value={departmentName}
                    onChange={(e) => setDepartmentName(e.target.value)}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Departman Açıklaması: </label>
                  <input
                    type="text"
                    name="departmentDescription"
                    placeholder="Departman açıklamasını giriniz"
                    className="form-control"
                    value={departmentDescription}
                    onChange={(e) => setDepartmentDescription(e.target.value)}
                  />
                </div>
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-primary"
                    onClick={saveOrUpdateDepartment}
                  >
                    <i className="bi bi-check-lg me-2"></i>
                    Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentComponent;
