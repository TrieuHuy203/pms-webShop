using PMS.Contracts;
using PMS.DomainEntities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace PMS.DAL
{
    /// <summary>
    /// UserRepository = lớp truy cập dữ liệu (data access)
    /// Implement IUserRepository (contract)
    /// </summary>
    public class UserRepository : IUserRepository
    {
        private readonly ApplicationDbContext _dbContext;

        /// <summary>
        /// Constructor: inject DbContext
        /// </summary>
        public UserRepository(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext ?? throw new ArgumentNullException(nameof(dbContext));
        }

        /// <summary>
        /// Kiểm tra email đã tồn tại chưa
        /// </summary>
        public async Task<bool> EmailExistsAsync(string email)
        {
            // AnyAsync: true nếu tìm thấy email
            return await _dbContext.Users.AnyAsync(u => u.Email == email);
        }

        /// <summary>
        /// Kiểm tra username đã tồn tại chưa
        /// </summary>
        public async Task<bool> UsernameExistsAsync(string username)
        {
            return await _dbContext.Users.AnyAsync(u => u.UserName == username);
        }

        /// <summary>
        /// Thêm user mới vào database
        /// </summary>
        public async Task<User> AddUserAsync(User user)
        {
            if (user == null)
                throw new ArgumentNullException(nameof(user));

            // Add vào DbContext (chưa lưu DB)
            await _dbContext.Users.AddAsync(user);

            // SaveChangesAsync: thực thi INSERT SQL
            await _dbContext.SaveChangesAsync();

            // Return user đã có Id
            return user;
        }

        /// <summary>
/// Tìm user theo username hoặc email
/// </summary>
public async Task<User?> GetByUsernameOrEmailAsync(string usernameOrEmail)
{
    return await _dbContext.Users
        .FirstOrDefaultAsync(u => 
            u.UserName == usernameOrEmail || 
            u.Email == usernameOrEmail
        );
}

        public async Task<List<User>> GetAllAsync(string? keyword = null)
        {
            var query = _dbContext.Users.AsNoTracking();

            if (!string.IsNullOrWhiteSpace(keyword))
            {
                var trimmed = keyword.Trim();
                query = query.Where(u =>
                    u.UserName.Contains(trimmed) ||
                    u.Email.Contains(trimmed) ||
                    u.FullName.Contains(trimmed)
                );
            }

            return await query.ToListAsync();
        }

        public async Task<User?> GetByIdAsync(int id)
        {
            return await _dbContext.Users.FirstOrDefaultAsync(u => u.Id == id);
        }

        public async Task UpdateAsync(User user)
        {
            if (user == null) throw new ArgumentNullException(nameof(user));

            _dbContext.Users.Update(user);
            await _dbContext.SaveChangesAsync();
        }

        public async Task DeleteAsync(User user)
        {
            if (user == null) throw new ArgumentNullException(nameof(user));

            _dbContext.Users.Remove(user);
            await _dbContext.SaveChangesAsync();
        }
    }
}