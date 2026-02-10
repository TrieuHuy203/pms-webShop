using PMS.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    public interface IProductService
    {
        Task<ProductResponse> CreateAsync(ProductCreateRequest request);
        Task<List<ProductListItemResponse>> GetAllAsync(string? keyword = null);
        Task<ProductResponse?> GetByIdAsync(int id);
        Task<ProductResponse> UpdateAsync(int id, ProductUpdateRequest request);
        Task DeleteAsync(int id);
    }
}