import type { Student } from '../../utils/types';

const studentInitial: Student[] = [
  { id: 'SV001', name: 'Nguyễn Văn A', age: 20, gender: 'Nam' },
  { id: 'SV002', name: 'Nguyễn Văn B', age: 21, gender: 'Nữ' },
  { id: 'SV003', name: 'Nguyễn Văn C', age: 19, gender: 'Nam' },
];

type ActionTypes =
  | { type: 'ADD'; payload: Student }
  | { type: 'EDIT'; payload: Student }
  | { type: 'DELETE'; payload: { id: string } }
  | { type: 'SEARCH'; payload: { name: string } };

const studentReducer = (state = studentInitial, action: ActionTypes): Student[] => {
  switch (action.type) {
    case 'ADD': {
      return [...state, action.payload];
    }

    case 'EDIT': {
      return state.map((s) =>
        s.id === action.payload.id ? action.payload : s
      );
    }

    case 'DELETE': {
      return state.filter((s) => s.id !== action.payload.id);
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
