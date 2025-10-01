using TodoApp.Models;
using TodoApp.Config;
using TodoApp.Services;
using Microsoft.AspNetCore.Mvc.ApiExplorer;
using Microsoft.AspNetCore.Mvc;
using TodoApi.Config;



namespace TodoApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TodoController : ControllerBase
    {

        private readonly TodoServices _TodoServices;

        public TodoController(TodoServices _todoServices)
        {
            _TodoServices = _todoServices;
        }



        [HttpGet]

        public async Task<ActionResult<List<TodoCollection>>> GetAll()
        {
            var todos = await _TodoServices.GetTodos();

            if (todos == null)
            {
                return NotFound(new ApiResponse<List<TodoCollection>>
                {
                    Success = false,
                    Message = " data not found ",
                    Data = null
                });
            }
            else
            {
                return Ok(new ApiResponse<List<TodoCollection>>
                {
                    Success = true,
                    Message = " data Fetched successfully... ",
                    Data = todos

                });

            }
        }




        [HttpPost]
        public async Task<ActionResult<List<TodoCollection>>> AddTodo(TodoCollection todo)
        {
            await _TodoServices.AddTodo(todo);

            return Ok(new ApiResponse<TodoCollection>
            {
                Success = todo != null,
                Message = todo != null ? "Todo saved" : "Todo not save",
                Data = todo
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<TodoCollection>>> GetById(string id)
        {
            var todo = await _TodoServices.GetById(id);

            if (todo == null)
            {
                return NotFound(new ApiResponse<TodoCollection>
                {
                    Success = false,
                    Message = "Todo not found",
                    Data = null
                });
            }

            return Ok(new ApiResponse<TodoCollection>
            {
                Success = true,
                Message = "Data fetched successfully",
                Data = todo
            });
        }





        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(string id)
        {
            try
            {
                await _TodoServices.Delete(id);
                return Ok(new ApiResponse<TodoCollection>
                {
                    Success = true,
                    Message = "Todo deleted"
                });


            }
            catch (System.Exception e)
            {
                return BadRequest(new ApiResponse<TodoCollection>
                {
                    Success = false,
                    Message = e.Message
                });
            }

        }


        [HttpPatch("{id}")]
        public async Task<ActionResult> Update(string id, TodoCollection todo)
        {

            await _TodoServices.UpdateTodo(id, todo);

            return Ok(new ApiResponse<TodoCollection>
            {
                Success = true,
                Message = "Todo updated...",
                Data = todo


            });




        }


        [HttpGet("status/{val}")]
        public async Task<ActionResult<ApiResponse<List<TodoCollection>>>> GetByStatus(int val)
        {
            var s = (status)val; // cast int to enum
            var todos = await _TodoServices.GetByStatus(s);

            return Ok(new ApiResponse<List<TodoCollection>>
            {
                Success = true,
                Message = "Data fetched successfully...",
                Data = todos
            });
        }



        [HttpGet("priority/{val}")]
        public async Task<ActionResult<ApiResponse<TodoCollection>>> GetByPriority(int val)
        {
            var p = (priority)val;
            var todos = await _TodoServices.GetByPriority(p);

            return Ok(new ApiResponse<List<TodoCollection>>
            {

                Success = true,
                Message = "data fetched successfully...",
                Data=todos

            });
        }








    }
}