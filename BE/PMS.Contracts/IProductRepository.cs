using PMS.DomainEntities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    public interface IProductRepository
    {
        Task<bool> CodeExistsAsync(string code);
        Task<Product> AddProductAsync(Product product);
        Task<List<Product>> GetAllAsync(string? keyword = null);
        Task<Product?> GetByIdAsync(int id);
        Task UpdateAsync(Product product);
        Task DeleteAsync(Product product);
    }
}