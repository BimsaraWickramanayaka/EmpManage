using EmployeeDeptApi.DTOs;
using EmployeeDeptApi.Models;
using EmployeeDeptApi.Repositories;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace EmployeeDeptApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeRepository _repo;
        public EmployeesController(IEmployeeRepository repo) => _repo = repo;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _repo.GetAllAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null) return NotFound();
            return Ok(e);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Employee emp)
        {
            // Basic server-side validation
            if (string.IsNullOrWhiteSpace(emp.FirstName) || string.IsNullOrWhiteSpace(emp.LastName) ||
                string.IsNullOrWhiteSpace(emp.Email))
                return BadRequest(new { message = "FirstName, LastName and Email are required." });

            try
            {
                var id = await _repo.CreateAsync(emp);
                return CreatedAtAction(nameof(Get), new { id }, null);
            }
            catch (InvalidOperationException ex)
            {
                // Handle duplicate email or business logic errors
                return BadRequest(new { message = ex.Message });
            }
            catch
            {
                // Handle unexpected errors
                return StatusCode(500, new { message = "An error occurred while creating the employee." });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Employee emp)
        {
            if (id != emp.EmployeeID) 
                return BadRequest(new { message = "Employee ID mismatch." });
            
            try
            {
                var ok = await _repo.UpdateAsync(emp);
                if (!ok) return NotFound(new { message = "Employee not found." });
                return NoContent();
            }
            catch (InvalidOperationException ex)
            {
                // Handle duplicate email or business logic errors
                return BadRequest(new { message = ex.Message });
            }
            catch
            {
                // Handle unexpected errors
                return StatusCode(500, new { message = "An error occurred while updating the employee." });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _repo.DeleteAsync(id);
            if (!ok) return NotFound();
            return NoContent();
        }
    }
}

