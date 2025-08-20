interface Student {
  code: string;
  name: string;
  age: number;
  gender: string;
}

interface StudentRowProps {
  index: number;
  student: Student;
}

export default function StudentRow({ index, student }: StudentRowProps) {
  return (
    <tr>
      <td>{index}</td>
      <td>{student.code}</td>
      <td>{student.name}</td>
      <td>{student.age}</td>
      <td>{student.gender}</td>
      <td>
        <div className="template-demo">
          <button type="button" className="btn btn-danger btn-icon-text">Xem</button>
          <button type="button" className="btn btn-warning btn-icon-text">Sửa</button>
          <button type="button" className="btn btn-success btn-icon-text">Xóa</button>
        </div>
      </td>
    </tr>
  );
}