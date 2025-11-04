using EmployeeDeptApi.DTOs;
using EmployeeDeptApi.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EmployeeDeptApi.Repositories
{
    public interface IEmployeeRepository
    {
        Task<IEnumerable<EmployeeDto>> GetAllAsync();
        Task<EmployeeDto?> GetByIdAsync(int id);
        Task<int> CreateAsync(Employee emp);
        Task<bool> UpdateAsync(Employee emp);
        Task<bool> DeleteAsync(int id);
    }
}

