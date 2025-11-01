using Microsoft.AspNetCore.Mvc;
using TaskMaster.Api.Models; 

namespace TaskMaster.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")] 
    public class TasksController : ControllerBase
    {
        // In-Memory Data Storage
        private static List<TaskItem> _tasks = new List<TaskItem>
        {
            new TaskItem { Description = "Review Assignment Requirements", IsCompleted = true },
            new TaskItem { Description = "Implement Frontend UI Logic", IsCompleted = false }
        };

        // GET /api/tasks
        [HttpGet]
        public ActionResult<IEnumerable<TaskItem>> GetTasks()
        {
            return Ok(_tasks);
        }

        // POST /api/tasks
        [HttpPost]
        public ActionResult<TaskItem> AddTask(TaskItem task)
        {
            if (string.IsNullOrWhiteSpace(task.Description)) return BadRequest();
            _tasks.Add(task);
            return CreatedAtAction(nameof(GetTasks), new { id = task.Id }, task);
        }

        // PUT /api/tasks/{id}
        [HttpPut("{id}")]
        public IActionResult ToggleTaskStatus(Guid id)
        {
            var taskToUpdate = _tasks.FirstOrDefault(t => t.Id == id);
            if (taskToUpdate == null) return NotFound(); 

            taskToUpdate.IsCompleted = !taskToUpdate.IsCompleted;
            return NoContent(); 
        }

        // DELETE /api/tasks/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteTask(Guid id)
        {
            var taskToRemove = _tasks.FirstOrDefault(t => t.Id == id);
            if (taskToRemove == null) return NotFound();

            _tasks.Remove(taskToRemove);
            return NoContent();
        }
    }
}