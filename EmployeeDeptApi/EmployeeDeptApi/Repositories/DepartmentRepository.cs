using EmployeeDeptApi.Models;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using Microsoft.Data.SqlClient;
using System.Threading.Tasks;

namespace EmployeeDeptApi.Repositories
{
    public class DepartmentRepository : IDepartmentRepository
    {
        private readonly string _conn;
        public DepartmentRepository(IConfiguration config)
        {
            _conn = config.GetConnectionString("DefaultConnection");
            if (string.IsNullOrWhiteSpace(_conn))
                throw new InvalidOperationException("Connection string 'DefaultConnection' not found.");
        }

        public async Task<IEnumerable<Department>> GetAllAsync()
        {
            var list = new List<Department>();
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = "SELECT DepartmentID, DepartmentCode, DepartmentName FROM Departments ORDER BY DepartmentName";
                await conn.OpenAsync();
                using (var rdr = await cmd.ExecuteReaderAsync())
                {
                    while (await rdr.ReadAsync())
                    {
                        list.Add(new Department
                        {
                            DepartmentID = (int)rdr["DepartmentID"],
                            DepartmentCode = (string)rdr["DepartmentCode"],
                            DepartmentName = (string)rdr["DepartmentName"]
                        });
                    }
                }
            }
            return list;
        }

        public async Task<Department?> GetByIdAsync(int id)
        {
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = "SELECT DepartmentID, DepartmentCode, DepartmentName FROM Departments WHERE DepartmentID = @id";
                cmd.Parameters.AddWithValue("@id", id);
                await conn.OpenAsync();
                using (var rdr = await cmd.ExecuteReaderAsync())
                {
                    if (await rdr.ReadAsync())
                    {
                        return new Department
                        {
                            DepartmentID = (int)rdr["DepartmentID"],
                            DepartmentCode = (string)rdr["DepartmentCode"],
                            DepartmentName = (string)rdr["DepartmentName"]
                        };
                    }
                }
            }
            return null;
        }

        public async Task<int> CreateAsync(Department dept)
        {
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = @"INSERT INTO Departments (DepartmentCode, DepartmentName)
                                    VALUES (@code, @name);
                                    SELECT SCOPE_IDENTITY();";
                cmd.Parameters.AddWithValue("@code", dept.DepartmentCode);
                cmd.Parameters.AddWithValue("@name", dept.DepartmentName);
                await conn.OpenAsync();
                var id = await cmd.ExecuteScalarAsync();
                return Convert.ToInt32(id);
            }
        }

        public async Task<bool> UpdateAsync(Department dept)
        {
            using (var conn = new SqlConnection(_conn))
            using (var cmd = conn.CreateCommand())
            {
                cmd.CommandText = @"UPDATE Departments SET DepartmentCode=@code, DepartmentName=@name WHERE DepartmentID=@id";
                cmd.Parameters.AddWithValue("@code", dept.DepartmentCode);
                cmd.Parameters.AddWithValue("@name", dept.DepartmentName);
                cmd.Parameters.AddWithValue("@id", dept.DepartmentID);
                await conn.OpenAsync();
                var rows = await cmd.ExecuteNonQueryAsync();
                return rows > 0;
            }
        }

        public async Task<DeleteStatus> DeleteAsync(int id)
        {
            using (var conn = new SqlConnection(_conn))
            {
                await conn.OpenAsync();

                // check exists
                using (var checkCmd = conn.CreateCommand())
                {
                    checkCmd.CommandText = "SELECT COUNT(*) FROM Departments WHERE DepartmentID = @id";
                    checkCmd.Parameters.AddWithValue("@id", id);
                    var existsObj = await checkCmd.ExecuteScalarAsync();
                    var exists = Convert.ToInt32(existsObj) > 0;
                    if (!exists) return DeleteStatus.NotFound;
                }

                // check dependent employees
                using (var depCmd = conn.CreateCommand())
                {
                    depCmd.CommandText = "SELECT COUNT(*) FROM Employees WHERE DepartmentID = @id";
                    depCmd.Parameters.AddWithValue("@id", id);
                    var depObj = await depCmd.ExecuteScalarAsync();
                    var depCount = Convert.ToInt32(depObj);
                    if (depCount > 0) return DeleteStatus.HasEmployees;
                }

                // safe to delete
                using (var delCmd = conn.CreateCommand())
                {
                    delCmd.CommandText = "DELETE FROM Departments WHERE DepartmentID = @id";
                    delCmd.Parameters.AddWithValue("@id", id);
                    var rows = await delCmd.ExecuteNonQueryAsync();
                    return rows > 0 ? DeleteStatus.Deleted : DeleteStatus.NotFound;
                }
            }
        }
    }
}

