using Microsoft.AspNetCore.Mvc;
using PMS.Contracts;
using System;
using System.Threading.Tasks;

namespace PMS.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserLogsController : ControllerBase
    {
        private readonly IUserLogService _userLogService;

        public UserLogsController(IUserLogService userLogService)
        {
            _userLogService = userLogService ?? throw new ArgumentNullException(nameof(userLogService));
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] string? keyword, [FromQuery] int? userId)
        {
            try
            {
                var result = await _userLogService.GetAllAsync(keyword, userId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }
}
