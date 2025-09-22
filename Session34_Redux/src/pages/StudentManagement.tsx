import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useState } from 'react';
import type { Student } from '../utils/types';

const StudentManagement = () => {
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [keyword, setKeyword] = useState('');

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar onSearch={setKeyword} />
        <StudentList onEdit={setEditingStudent} keyword={keyword} />
      </div>
      <StudentForm onEdit={editingStudent} />
    </div>
  );
};

export default StudentManagement;
