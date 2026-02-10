using PMS.Contracts;
using PMS.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace PMS.BusinessService
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;

        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository ?? throw new ArgumentNullException(nameof(userRepository));
        }

        public async Task<List<UserListItemResponse>> GetAllAsync(string? keyword = null)
        {
            var users = await _userRepository.GetAllAsync(keyword);

            return users.Select(u => new UserListItemResponse
            {
                Id = u.Id,
                UserName = u.UserName,
                Email = u.Email,
                FullName = u.FullName,
                PhoneNumber = u.PhoneNumber,
                IsActive = u.IsActive,
                CreatedDate = u.CreatedDate
            }).ToList();
        }

        public async Task<UserDetailResponse?> GetByIdAsync(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            if (user == null)
                return null;

            return new UserDetailResponse
            {
                Id = user.Id,
                UserName = user.UserName,
                Email = user.Email,
                FullName = user.FullName,
                PhoneNumber = user.PhoneNumber,
                IsActive = user.IsActive,
                CreatedDate = user.CreatedDate,
                LastModifiedDate = user.LastModifiedDate
            };
        }

        public async Task<UserDetailResponse> UpdateAsync(int id, UserUpdateRequest request)
        {
            if (request == null) throw new Exception("Request cannot be null");
            if (string.IsNullOrWhiteSpace(request.UserName)) throw new Exception("Username is required");
            if (string.IsNullOrWhiteSpace(request.Email)) throw new Exception("Email is required");
            if (string.IsNullOrWhiteSpace(request.FullName)) throw new Exception("Full name is required");

            var user = await _userRepository.GetByIdAsync(id);
            if (user == null) throw new Exception("User not found");

            user.UserName = request.UserName;
            user.Email = request.Email;
            user.FullName = request.FullName;
            user.PhoneNumber = request.PhoneNumber;
            user.IsActive = request.IsActive;
            user.LastModifiedDate = DateTime.UtcNow;

            await _userRepository.UpdateAsync(user);

            return new UserDetailResponse
            {
                Id = user.Id,
                UserName = user.UserName,
                Email = user.Email,
                FullName = user.FullName,
                PhoneNumber = user.PhoneNumber,
                IsActive = user.IsActive,
                CreatedDate = user.CreatedDate,
                LastModifiedDate = user.LastModifiedDate
            };
        }

        public async Task DeleteAsync(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            if (user == null) throw new Exception("User not found");

            await _userRepository.DeleteAsync(user);
        }

        public async Task<UserDetailResponse> CreateAsync(UserCreateRequest request)
        {
            if (request == null) throw new Exception("Request cannot be null");
            if (string.IsNullOrWhiteSpace(request.UserName)) throw new Exception("Username is required");
            if (string.IsNullOrWhiteSpace(request.Email)) throw new Exception("Email is required");
            if (string.IsNullOrWhiteSpace(request.FullName)) throw new Exception("Full name is required");
            if (string.IsNullOrWhiteSpace(request.Password)) throw new Exception("Password is required");

            var emailExists = await _userRepository.EmailExistsAsync(request.Email);
            if (emailExists) throw new Exception("Email already exists");

            var usernameExists = await _userRepository.UsernameExistsAsync(request.UserName);
            if (usernameExists) throw new Exception("Username already exists");

            var passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

            var user = new PMS.DomainEntities.User
            {
                UserName = request.UserName,
                Email = request.Email,
                FullName = request.FullName,
                PhoneNumber = request.PhoneNumber,
                PasswordHash = passwordHash,
                IsActive = request.IsActive,
                CreatedDate = DateTime.UtcNow
            };

            var created = await _userRepository.AddUserAsync(user);

            return new UserDetailResponse
            {
                Id = created.Id,
                UserName = created.UserName,
                Email = created.Email,
                FullName = created.FullName,
                PhoneNumber = created.PhoneNumber,
                IsActive = created.IsActive,
                CreatedDate = created.CreatedDate,
                LastModifiedDate = created.LastModifiedDate
            };
        }
    }
}
