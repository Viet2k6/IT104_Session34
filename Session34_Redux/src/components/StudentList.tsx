import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import React from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import type { Student } from '../utils/types';

interface Props {
  onEdit: (student: Student) => void;
  keyword: string;
}

const StudentList: React.FC<Props> = ({ onEdit, keyword }) => {
  const dispatch = useAppDispatch();
  const students = useAppSelector((store) => store.student);

  const handleDelete = (id: string) => {
    const confirm = window.confirm('Bạn có chắc chắn muốn xóa sinh viên này không?');
    if (confirm) {
      dispatch({ type: 'DELETE', payload: { id } });
    }
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {filtered.length === 0 ? (
        <Typography variant="h6" color="textSecondary">
          Không có sinh viên nào được tìm thấy
        </Typography>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Mã sinh viên</TableCell>
                <TableCell>Tên sinh viên</TableCell>
                 <TableCell>Tuổi</TableCell>
                <TableCell>Giới tính</TableCell>
                <TableCell>Hành động</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((s, i) => (
                <TableRow key={s.id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell>{s.id}</TableCell>
                  <TableCell>{s.name}</TableCell>
                  <TableCell>{s.age}</TableCell>
                  <TableCell>{s.gender}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="contained" color="error">
                        Xem
                      </Button>
                      <Button variant="contained" color="warning" onClick={() => onEdit(s)}>
                        Sửa
                      </Button>
                      <Button
                        onClick={() => handleDelete(s.id || '')}
                        variant="contained"
                        color="success"
                      >
                        Xóa
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
};

export default StudentList;
