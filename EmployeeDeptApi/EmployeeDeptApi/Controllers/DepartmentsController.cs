using EmployeeDeptApi.Models;
using EmployeeDeptApi.Repositories;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace EmployeeDeptApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DepartmentsController : ControllerBase
    {
        private readonly IDepartmentRepository _repo;
        public DepartmentsController(IDepartmentRepository repo) => _repo = repo;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _repo.GetAllAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var d = await _repo.GetByIdAsync(id);
            if (d == null) return NotFound();
            return Ok(d);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Department dept)
        {
            if (string.IsNullOrWhiteSpace(dept.DepartmentCode) || string.IsNullOrWhiteSpace(dept.DepartmentName))
                return BadRequest("Code and Name are required.");

            var id = await _repo.CreateAsync(dept);
            return CreatedAtAction(nameof(Get), new { id }, null);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Department dept)
        {
            if (id != dept.DepartmentID) return BadRequest();
            var ok = await _repo.UpdateAsync(dept);
            if (!ok) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var result = await _repo.DeleteAsync(id);
                return result switch
                {
                    Repositories.DeleteStatus.Deleted => NoContent(),
                    Repositories.DeleteStatus.HasEmployees => Conflict(new { message = "Cannot delete department with active employees." }),
                    Repositories.DeleteStatus.NotFound => NotFound(),
                    _ => StatusCode(500)
                };
            }
            catch
            {
                return StatusCode(500);
            }
        }
    }
}

