using PMS.Contracts;
using PMS.DomainEntities;
using PMS.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace PMS.DAL
{
    public class UserLogRepository : IUserLogRepository
    {
        private readonly ApplicationDbContext _dbContext;

        public UserLogRepository(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext ?? throw new ArgumentNullException(nameof(dbContext));
        }

        public async Task AddAsync(UserLog log)
        {
            if (log == null) throw new ArgumentNullException(nameof(log));

            await _dbContext.Set<UserLog>().AddAsync(log);
            await _dbContext.SaveChangesAsync();
        }

        public async Task<List<UserLogListItemResponse>> GetAllAsync(string? keyword = null, int? userId = null)
        {
            var query = from log in _dbContext.UserLogs.AsNoTracking()
                        join user in _dbContext.Users.AsNoTracking()
                            on log.UserId equals user.Id
                        select new UserLogListItemResponse
                        {
                            Id = log.Id,
                            UserId = log.UserId,
                            UserName = user.UserName,
                            Email = user.Email,
                            Action = log.Action,
                            IpAddress = log.IpAddress,
                            UserAgent = log.UserAgent,
                            Note = log.Note,
                            CreatedAt = log.CreatedAt
                        };

            if (userId.HasValue)
            {
                query = query.Where(x => x.UserId == userId.Value);
            }

            if (!string.IsNullOrWhiteSpace(keyword))
            {
                var trimmed = keyword.Trim();
                query = query.Where(x =>
                    x.UserName.Contains(trimmed) ||
                    x.Email.Contains(trimmed) ||
                    x.Action.Contains(trimmed) ||
                    (x.Note != null && x.Note.Contains(trimmed))
                );
            }

            return await query
                .OrderByDescending(x => x.CreatedAt)
                .ToListAsync();
        }
    }
}
