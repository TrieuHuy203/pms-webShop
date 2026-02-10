using Microsoft.AspNetCore.Mvc;
using PMS.Contracts;
using PMS.DTOs;
using System;
using System.Threading.Tasks;

namespace PMS.WebAPI.Controllers
{
    /// <summary>
    /// Controller xử lý các endpoint liên quan đến authentication
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IUserLogService _userLogService;

        /// <summary>
        /// Constructor: inject IAuthService
        /// </summary>
        public AuthController(IAuthService authService, IUserLogService userLogService)
        {
            _authService = authService ?? throw new ArgumentNullException(nameof(authService));
            _userLogService = userLogService ?? throw new ArgumentNullException(nameof(userLogService));
        }

        /// <summary>
        /// POST /api/auth/register
        /// Endpoint để user đăng ký
        /// </summary>
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            try
            {
                // Check request null
                if (request == null)
                {
                    return BadRequest(new AuthResponse
                    {
                        Success = false,
                        Message = "Request body cannot be null"
                    });
                }

                // Gọi AuthService xử lý logic
                var response = await _authService.RegisterAsync(request);

                // Nếu thành công → 200 OK
                if (response.Success)
                    return Ok(response);

                // Nếu thất bại → 400 BadRequest
                return BadRequest(response);
            }
            catch (Exception ex)
            {
                // Lỗi không mong muốn → 500
                return StatusCode(500, new AuthResponse
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}"
                });
            }
        }
        /// <summary>
/// POST /api/auth/login
/// Endpoint để user đăng nhập
/// </summary>
[HttpPost("login")]
public async Task<IActionResult> Login([FromBody] LoginRequest request)
{
    try
    {
        // Check request null
        if (request == null)
        {
            return BadRequest(new AuthResponse
            {
                Success = false,
                Message = "Request body cannot be null"
            });
        }

        // Gọi AuthService xử lý logic
        var response = await _authService.LoginAsync(request);

        // Nếu thành công → 200 OK
        if (response.Success)
        {
            if (response.UserId.HasValue)
            {
                await _userLogService.LogAsync(
                    response.UserId.Value,
                    "Login",
                    HttpContext.Connection.RemoteIpAddress?.ToString(),
                    Request.Headers["User-Agent"].ToString()
                );
            }

            return Ok(response);
        }

        // Nếu thất bại → 400 BadRequest
        return BadRequest(response);
    }
    catch (Exception ex)
    {
        // Lỗi không mong muốn → 500
        return StatusCode(500, new AuthResponse
        {
            Success = false,
            Message = $"Internal server error: {ex.Message}"
        });
    }

        }

        /// <summary>
        /// POST /api/auth/logout
        /// Endpoint để user đăng xuất (ghi log)
        /// </summary>
        [HttpPost("logout")]
        public async Task<IActionResult> Logout([FromBody] LogoutRequest request)
        {
            try
            {
                if (request == null)
                {
                    return BadRequest(new { message = "Request body cannot be null" });
                }

                await _userLogService.LogAsync(
                    request.UserId,
                    "Logout",
                    HttpContext.Connection.RemoteIpAddress?.ToString(),
                    Request.Headers["User-Agent"].ToString(),
                    request.Note
                );

                return Ok(new { message = "Logout logged" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = $"Internal server error: {ex.Message}" });
            }
        }
    }
}