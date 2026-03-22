import { useState } from 'react';
import './UserForm.css';

function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const hasData = Object.values(formData).some((val) => val.trim() !== '');

  return (
    <div className="user-form-container">
      <h2>Форма користувача</h2>
      <form className="user-form">
        <label>
          Ім'я:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Введіть ім'я"
          />
        </label>

        <label>
          Прізвище:
          <input
            type="text"
            name="surname"
            value={formData.surname}
            onChange={handleChange}
            placeholder="Введіть прізвище"
          />
        </label>

        <label>
          Код групи:
          <input
            type="text"
            name="groupCode"
            value={formData.groupCode}
            onChange={handleChange}
            placeholder="Введіть код групи"
          />
        </label>

        <label>
          Електронна пошта:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Введіть email"
          />
        </label>
      </form>

      {hasData && (
        <div className="user-data">
          <h3>Введені дані:</h3>
          <ul>
            <li><strong>Ім'я:</strong> {formData.name}</li>
            <li><strong>Прізвище:</strong> {formData.surname}</li>
            <li><strong>Код групи:</strong> {formData.groupCode}</li>
            <li><strong>Електронна пошта:</strong> {formData.email}</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default UserForm;
