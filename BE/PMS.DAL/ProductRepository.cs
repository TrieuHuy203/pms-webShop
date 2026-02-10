using PMS.Contracts;
using PMS.DomainEntities;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace PMS.DAL
{
    public class ProductRepository : IProductRepository
    {
        private readonly ApplicationDbContext _dbContext;

        public ProductRepository(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext ?? throw new ArgumentNullException(nameof(dbContext));
        }

        public async Task<bool> CodeExistsAsync(string code)
        {
            return await _dbContext.Products.AnyAsync(p => p.Code == code);
        }

// Tạo sản phẩm mới
        public async Task<Product> AddProductAsync(Product product)
        {
            if (product == null) throw new ArgumentNullException(nameof(product));

            await _dbContext.Products.AddAsync(product);
            await _dbContext.SaveChangesAsync();
            return product;
        }

// Lấy danh sách sản phẩm, có hỗ trợ filter theo keyword (code, name, category)
        public async Task<List<Product>> GetAllAsync(string? keyword = null)
        {
            var query = _dbContext.Products.AsNoTracking();

            if (!string.IsNullOrWhiteSpace(keyword))
            {
                var trimmed = keyword.Trim();
                query = query.Where(p =>
                    p.Code.Contains(trimmed) ||
                    p.Name.Contains(trimmed) ||
                    (p.Category != null && p.Category.Contains(trimmed))
                );
            }

            return await query.ToListAsync();
        }

// Lấy chi tiết sản phẩm theo Id
        public async Task<Product?> GetByIdAsync(int id)
        {
            return await _dbContext.Products.FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task UpdateAsync(Product product)
        {
            if (product == null) throw new ArgumentNullException(nameof(product));

            _dbContext.Products.Update(product);
            await _dbContext.SaveChangesAsync();
        }

// Xóa sản phẩm
        public async Task DeleteAsync(Product product)
        {
            if (product == null) throw new ArgumentNullException(nameof(product));

            _dbContext.Products.Remove(product);
            await _dbContext.SaveChangesAsync();
        }
    }
}