using PMS.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    public interface IUserService
    {
        Task<List<UserListItemResponse>> GetAllAsync(string? keyword = null);
        Task<UserDetailResponse?> GetByIdAsync(int id);
        Task<UserDetailResponse> UpdateAsync(int id, UserUpdateRequest request);
        Task DeleteAsync(int id);
        Task<UserDetailResponse> CreateAsync(UserCreateRequest request);
    }
}
