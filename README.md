# 🎓 Öğrenci Yönetim Sistemi (Student Management System)

Bu proje, üniversite veya eğitim kurumları için geliştirilmiş, **Full Stack** mimariye sahip modern bir Öğrenci ve Departman Yönetim Sistemidir. Backend tarafında **Spring Boot**'un gücü, Frontend tarafında ise **React**'in dinamik yapısı kullanılarak **RESTful API** standartlarına uygun şekilde tasarlanmıştır.

## 🚀 Proje Özellikleri

* **CRUD İşlemleri:** Öğrenci ve departman ekleme, okuma, güncelleme ve silme.
* **İlişkisel Veri:** Öğrencilerin belirli departmanlara atanabilmesi.
* **Modern Arayüz:** Kullanıcı dostu ve responsive tasarım (Bootstrap).
* **REST API:** Backend ve Frontend arasında JSON tabanlı güvenli veri iletişimi.
* **Veritabanı Yönetimi:** MySQL ile kalıcı veri saklama.

## 🛠️ Kullanılan Teknolojiler (Tech Stack)

### Backend
* **Java 17+**
* **Spring Boot 3.x** (Web, Data JPA)
* **Hibernate** (ORM)
* **MySQL** (Veritabanı)
* **Maven** (Bağımlılık Yönetimi)

### Frontend
* **React.js** (Vite ile)
* **Bootstrap 5** (UI Framework)
* **Axios** (HTTP İstekleri)
* **React Router** (Sayfa Yönlendirmesi)

---

## 📸 Ekran Görüntüleri

### 1. Öğrenci Listesi ve Yönetim Paneli
Kayıtlı tüm öğrencilerin listelendiği, düzenleme ve silme işlemlerinin yapıldığı ana ekran.
<img width="1918" height="907" alt="1" src="https://github.com/user-attachments/assets/558cf489-ea1b-4b65-aaf7-a72e1de532e0" />


### 2. Yeni Öğrenci Kaydı
Sisteme yeni bir öğrenci eklemek için kullanılan dinamik form yapısı.
<img width="1918" height="927" alt="2" src="https://github.com/user-attachments/assets/320d8841-75a1-42e3-bdb1-75fda28d098f" />


### 3. Departman Listesi
Kurumdaki departmanların yönetildiği liste görünümü.
<img width="1918" height="912" alt="3" src="https://github.com/user-attachments/assets/d724d20b-6ab6-4d32-87f0-faff83875d6d" />


### 4. Departman Ekleme
Yeni bir departman oluşturma ekranı.
<img width="1918" height="911" alt="4" src="https://github.com/user-attachments/assets/ac1a8b66-3266-4c8a-a8b7-fc2afadc19ec" />


---

## ⚙️ Kurulum ve Çalıştırma (Installation)

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz.

### Ön Hazırlık
1.  Bilgisayarınızda **Java JDK 17**, **Node.js** ve **MySQL** yüklü olmalıdır.
2.  MySQL'de aşağıdaki komut ile veritabanını oluşturun:
    ```sql
    CREATE DATABASE student_management_system;
    ```

### 1. Backend Kurulumu
```bash
cd ems-backend
# Veritabanı ayarlarını (username/password) src/main/resources/application.properties dosyasından güncelleyin.
./mvnw clean package
./mvnw spring-boot:run
```

### 2. Frontend Kurulumu
Yeni bir terminal açın ve frontend klasörüne gidin:
```bash
cd ems-frontend
npm install
npm run dev
```
Tarayıcınızda http://localhost:3000 (veya Vite'ın verdiği portu) açarak uygulamayı kullanabilirsiniz.
