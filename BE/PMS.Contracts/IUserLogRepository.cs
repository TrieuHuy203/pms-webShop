using PMS.DomainEntities;
using PMS.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    public interface IUserLogRepository
    {
        Task AddAsync(UserLog log);
        Task<List<UserLogListItemResponse>> GetAllAsync(string? keyword = null, int? userId = null);
    }
}
