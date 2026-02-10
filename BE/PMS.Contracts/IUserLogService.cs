using PMS.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    public interface IUserLogService
    {
        Task LogAsync(int userId, string action, string? ipAddress, string? userAgent, string? note = null);
        Task<List<UserLogListItemResponse>> GetAllAsync(string? keyword = null, int? userId = null);
    }
}
