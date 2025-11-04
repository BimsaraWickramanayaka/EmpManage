using EmployeeDeptApi.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EmployeeDeptApi.Repositories
{
    public interface IDepartmentRepository
    {
        Task<IEnumerable<Department>> GetAllAsync();
        Task<Department?> GetByIdAsync(int id);
        Task<int> CreateAsync(Department dept);
        Task<bool> UpdateAsync(Department dept);
        Task<DeleteStatus> DeleteAsync(int id);
    }
}
