import type { Student } from '../../utils/types';

const studentLocal = localStorage.getItem('students');
const studentInitial: Student[] = studentLocal ? JSON.parse(studentLocal) : [];

type ActionTypes =
  | { type: 'ADD'; payload: Student }
  | { type: 'EDIT'; payload: Student }
  | { type: 'DELETE'; payload: { id: string } }
  | { type: 'SEARCH'; payload: { name: string } }
 

const studentReducer = (state = studentInitial, action: ActionTypes): Student[] => {
  switch (action.type) {
    case 'ADD': {
      const updated = [...state, action.payload];
      localStorage.setItem('students', JSON.stringify(updated));
      return updated;
    }

    case 'EDIT': {
      const updated = state.map((s) =>
        s.id === action.payload.id ? action.payload : s
      );
      localStorage.setItem('students', JSON.stringify(updated));
      return updated;
    }

    case 'DELETE': {
      const filtered = state.filter((s) => s.id !== action.payload.id);
      localStorage.setItem('students', JSON.stringify(filtered));
      return filtered;
    }

    case 'SEARCH': {
      const keyword = action.payload.name.toLowerCase();
      const result = state.filter((s) =>
        s.name.toLowerCase().includes(keyword)
      );
      return result.length > 0 ? result : [];
    }

    default:
      return state;
  }
};

export default studentReducer;
