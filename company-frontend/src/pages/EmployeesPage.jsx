import EmployeeForm from '../components/employees/EmployeeForm';
import EmployeeList from '../components/employees/EmployeeList';

export default function EmployeesPage() {
	return (
		<div>
			<h2>Employees</h2>
			<EmployeeForm />
			<EmployeeList />
		</div>
	);
}
