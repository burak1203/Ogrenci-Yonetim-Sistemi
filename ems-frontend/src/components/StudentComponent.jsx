import ButtonLink from "./ButtonLink";
import useStudentComponentHook from "../hooks/useStudentComponentHook";

const StudentComponent = () => {
  const {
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
  } = useStudentComponentHook();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="mb-3">
            <ButtonLink text="← Geri Dön" toAction="/students" />
          </div>
          <div className="card shadow-custom">
            <div className="card-header">
              <h2 className="text-center m-0 text-primary">{title}</h2>
            </div>
            <div className="card-body">
              <form>
                <div className="form-group mb-3">
                  <label className="form-label">Ad: </label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Adınızı giriniz"
                    name="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">Soyad: </label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Soyadınızı giriniz"
                    name="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">E-posta: </label>
                  <input
                    className="form-control"
                    type="email"
                    placeholder="E-posta adresinizi giriniz"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Departman Seçiniz: </label>
                  <select
                    className="form-select"
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                  >
                    <option value="Select Department">Departman Seçiniz</option>
                    {departments.map((item) => {
                      return (
                        <option key={item.id} value={item.id}>
                          {item.departmentName}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-primary"
                    onClick={saveOrUpdateStudent}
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

export default StudentComponent;
