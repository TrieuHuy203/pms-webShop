using PMS.Contracts;
using PMS.DomainEntities;
using PMS.DTOs;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.BusinessService
{
    public class UserLogService : IUserLogService
    {
        private readonly IUserLogRepository _userLogRepository;

        public UserLogService(IUserLogRepository userLogRepository)
        {
            _userLogRepository = userLogRepository ?? throw new ArgumentNullException(nameof(userLogRepository));
        }

        public async Task LogAsync(int userId, string action, string? ipAddress, string? userAgent, string? note = null)
        {
            var log = new UserLog
            {
                UserId = userId,
                Action = action,
                IpAddress = ipAddress,
                UserAgent = userAgent,
                Note = note,
                CreatedAt = DateTime.UtcNow
            };

            await _userLogRepository.AddAsync(log);
        }

        public async Task<List<UserLogListItemResponse>> GetAllAsync(string? keyword = null, int? userId = null)
        {
            return await _userLogRepository.GetAllAsync(keyword, userId);
        }
    }
}
