import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';

import React, { useEffect } from 'react';
import type { Student } from '../utils/types';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';

interface Props {
  onEdit?: Student | null;
}

const StudentForm: React.FC<Props> = ({ onEdit }) => {
  const dispatch = useAppDispatch();
  const students = useAppSelector((state) => state.student);

  const [form, setForm] = React.useState<Student>({
    id: '',
    name: '',
    age: 0,
    gender: 'Nam',
    birthday: '',
    hometown: '',
    address: '',
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isEditMode, setIsEditMode] = React.useState(false);

  useEffect(() => {
    if (onEdit) {
      setForm(onEdit);
      setIsEditMode(true);
    }
  }, [onEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === 'age' ? Number(value) : value });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.id?.trim()) {
      newErrors.id = 'Mã sinh viên không được để trống';
    } else if (
      students.some((s) => s.id === form.id && (!isEditMode || s.id !== onEdit?.id))
    ) {
      newErrors.id = 'Mã sinh viên đã tồn tại';
    }

    if (!form.name?.trim()) {
      newErrors.name = 'Tên sinh viên không được để trống';
    } else if (
      students.some((s) => s.name === form.name && (!isEditMode || s.id !== onEdit?.id))
    ) {
      newErrors.name = 'Tên sinh viên đã tồn tại';
    }

    if (form.age === undefined || form.age < 1) {
      newErrors.age = 'Tuổi không hợp lệ';
    }

    if (!form.birthday) {
      newErrors.birthday = 'Ngày sinh không được để trống';
    } else if (new Date(form.birthday) > new Date()) {
      newErrors.birthday = 'Ngày sinh không được là ngày trong tương lai';
    }

    if (!form.hometown?.trim()) {
      newErrors.hometown = 'Nơi sinh không được để trống';
    }

    if (!form.address?.trim()) {
      newErrors.address = 'Địa chỉ không được để trống';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    if (isEditMode) {
      dispatch({ type: 'EDIT', payload: form });
    } else {
      dispatch({ type: 'ADD', payload: form });
    }

    setForm({
      id: '',
      name: '',
      age: 0,
      gender: 'Nam',
      birthday: '',
      hometown: '',
      address: '',
    });

    setErrors({});
    setIsEditMode(false);
    document.querySelector<HTMLInputElement>('input[name="id"]')?.focus();
  };

  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">
        {isEditMode ? 'Cập nhật thông tin sinh viên' : 'Thông Tin Sinh Viên'}
      </h2>
      <div className="flex flex-col gap-4">
        <TextField
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          fullWidth
          error={!!errors.id}
          helperText={errors.id}
          disabled={isEditMode}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          error={!!errors.name}
          helperText={errors.name}
        />
        <TextField
          label="Tuổi"
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          fullWidth
          error={!!errors.age}
          helperText={errors.age}
        />
        <Select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          fullWidth
        >
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>
        <TextField
          type="date"
          label="Ngày sinh"
          name="birthday"
          value={form.birthday}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
          error={!!errors.birthday}
          helperText={errors.birthday}
        />
        <TextField
          label="Nơi sinh"
          name="hometown"
          value={form.hometown}
          onChange={handleChange}
          fullWidth
          error={!!errors.hometown}
          helperText={errors.hometown}
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address}
          onChange={handleChange}
          fullWidth
          error={!!errors.address}
          helperText={errors.address}
        />
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default StudentForm;
