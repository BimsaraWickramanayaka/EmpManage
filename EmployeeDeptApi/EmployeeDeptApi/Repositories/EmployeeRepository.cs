using EmployeeDeptApi.DTOs;
using EmployeeDeptApi.Models;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using Microsoft.Data.SqlClient;
using System.Threading.Tasks;

namespace EmployeeDeptApi.Repositories
{
    public class EmployeeRepository : IEmployeeRepository
    {
        private readonly string _conn;
        public EmployeeRepository(IConfiguration config)
        {
            _conn = config.GetConnectionString("DefaultConnection");
            if (string.IsNullOrWhiteSpace(_conn))
                throw new InvalidOperationException("Connection string 'DefaultConnection' not found.");
        }

        private int CalculateAge(DateTime dob)
        {
            var today = DateTime.Today;
            var age = today.Year - dob.Year;
            if (dob.Date > today.AddYears(-age)) age--;
            return age;
        }

        public async Task<IEnumerable<EmployeeDto>> GetAllAsync()
        {
            var list = new List<EmployeeDto>();
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = @"
                    SELECT e.EmployeeID, e.FirstName, e.LastName, e.Email, e.DateOfBirth, e.Salary, e.DepartmentID, d.DepartmentName
                    FROM Employees e
                    JOIN Departments d ON e.DepartmentID = d.DepartmentID
                    ORDER BY e.LastName, e.FirstName";
                await conn.OpenAsync();
                using (var rdr = await cmd.ExecuteReaderAsync())
                {
                    while (await rdr.ReadAsync())
                    {
                        var dob = (DateTime)rdr["DateOfBirth"];
                        list.Add(new EmployeeDto
                        {
                            EmployeeID = (int)rdr["EmployeeID"],
                            FirstName = (string)rdr["FirstName"],
                            LastName = (string)rdr["LastName"],
                            Email = (string)rdr["Email"],
                            DateOfBirth = dob,
                            Age = CalculateAge(dob),
                            Salary = (decimal)rdr["Salary"],
                            DepartmentID = (int)rdr["DepartmentID"],
                            DepartmentName = (string)rdr["DepartmentName"]
                        });
                    }
                }
            }
            return list;
        }

        public async Task<EmployeeDto?> GetByIdAsync(int id)
        {
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = @"
                    SELECT e.EmployeeID, e.FirstName, e.LastName, e.Email, e.DateOfBirth, e.Salary, e.DepartmentID, d.DepartmentName
                    FROM Employees e
                    JOIN Departments d ON e.DepartmentID = d.DepartmentID
                    WHERE e.EmployeeID = @id";
                cmd.Parameters.AddWithValue("@id", id);
                await conn.OpenAsync();
                using (var rdr = await cmd.ExecuteReaderAsync())
                {
                    if (await rdr.ReadAsync())
                    {
                        var dob = (DateTime)rdr["DateOfBirth"];
                        return new EmployeeDto
                        {
                            EmployeeID = (int)rdr["EmployeeID"],
                            FirstName = (string)rdr["FirstName"],
                            LastName = (string)rdr["LastName"],
                            Email = (string)rdr["Email"],
                            DateOfBirth = dob,
                            Age = CalculateAge(dob),
                            Salary = (decimal)rdr["Salary"],
                            DepartmentID = (int)rdr["DepartmentID"],
                            DepartmentName = (string)rdr["DepartmentName"]
                        };
                    }
                }
            }
            return null;
        }

        public async Task<int> CreateAsync(Employee emp)
        {
            using (var conn = new SqlConnection(_conn))
            {
                // CHECK IF EMAIL ALREADY EXISTS
                using (var checkCmd = conn.CreateCommand())
                {
                    checkCmd.CommandText = "SELECT COUNT(*) FROM Employees WHERE Email = @email";
                    checkCmd.Parameters.AddWithValue("@email", emp.Email);
                    await conn.OpenAsync();
                    var emailExists = Convert.ToInt32(await checkCmd.ExecuteScalarAsync()) > 0;
                    
                    if (emailExists)
                        throw new InvalidOperationException($"Email '{emp.Email}' is already in use. Please use a different email address.");
                }

                // INSERT NEW EMPLOYEE
                using (var cmd = conn.CreateCommand())
                {
                    cmd.CommandText = @"
                        INSERT INTO Employees (FirstName, LastName, Email, DateOfBirth, Salary, DepartmentID)
                        VALUES (@fn, @ln, @email, @dob, @salary, @dept);
                        SELECT SCOPE_IDENTITY();";
                    cmd.Parameters.AddWithValue("@fn", emp.FirstName);
                    cmd.Parameters.AddWithValue("@ln", emp.LastName);
                    cmd.Parameters.AddWithValue("@email", emp.Email);
                    cmd.Parameters.AddWithValue("@dob", emp.DateOfBirth);
                    cmd.Parameters.AddWithValue("@salary", emp.Salary);
                    cmd.Parameters.AddWithValue("@dept", emp.DepartmentID);
                    
                    var id = await cmd.ExecuteScalarAsync();
                    return Convert.ToInt32(id);
                }
            }
        }

        public async Task<bool> UpdateAsync(Employee emp)
        {
            using (var conn = new SqlConnection(_conn))
            {
                // CHECK IF EMAIL ALREADY EXISTS (for a different employee)
                using (var checkCmd = conn.CreateCommand())
                {
                    checkCmd.CommandText = "SELECT COUNT(*) FROM Employees WHERE Email = @email AND EmployeeID != @id";
                    checkCmd.Parameters.AddWithValue("@email", emp.Email);
                    checkCmd.Parameters.AddWithValue("@id", emp.EmployeeID);
                    await conn.OpenAsync();
                    var emailExists = Convert.ToInt32(await checkCmd.ExecuteScalarAsync()) > 0;
                    
                    if (emailExists)
                        throw new InvalidOperationException($"Email '{emp.Email}' is already in use by another employee. Please use a different email address.");
                }

                // UPDATE EMPLOYEE
                using (var cmd = conn.CreateCommand())
                {
                    cmd.CommandText = @"
                        UPDATE Employees
                        SET FirstName=@fn, LastName=@ln, Email=@email, DateOfBirth=@dob, Salary=@salary, DepartmentID=@dept
                        WHERE EmployeeID=@id";
                    cmd.Parameters.AddWithValue("@fn", emp.FirstName);
                    cmd.Parameters.AddWithValue("@ln", emp.LastName);
                    cmd.Parameters.AddWithValue("@email", emp.Email);
                    cmd.Parameters.AddWithValue("@dob", emp.DateOfBirth);
                    cmd.Parameters.AddWithValue("@salary", emp.Salary);
                    cmd.Parameters.AddWithValue("@dept", emp.DepartmentID);
                    cmd.Parameters.AddWithValue("@id", emp.EmployeeID);
                    
                    var rows = await cmd.ExecuteNonQueryAsync();
                    return rows > 0;
                }
            }
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = "DELETE FROM Employees WHERE EmployeeID = @id";
                cmd.Parameters.AddWithValue("@id", id);
                await conn.OpenAsync();
                var rows = await cmd.ExecuteNonQueryAsync();
                return rows > 0;
            }
        }
    }
}

