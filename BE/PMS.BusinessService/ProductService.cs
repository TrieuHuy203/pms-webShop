using PMS.Contracts;
using PMS.DomainEntities;
using PMS.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace PMS.BusinessService
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _productRepository;

        public ProductService(IProductRepository productRepository)
        {
            _productRepository = productRepository ?? throw new ArgumentNullException(nameof(productRepository));
        }

        // Tạo sản phẩm mới
        public async Task<ProductResponse> CreateAsync(ProductCreateRequest request)
        {
            // 1) Validate dữ liệu đầu vào
            if (request == null) throw new Exception("Request cannot be null");
            if (string.IsNullOrWhiteSpace(request.Code)) throw new Exception("Code is required");
            if (string.IsNullOrWhiteSpace(request.Name)) throw new Exception("Name is required");

            // 2) Kiểm tra trùng mã sản phẩm
            bool codeExists = await _productRepository.CodeExistsAsync(request.Code);
            if (codeExists) throw new Exception("Product code already exists");

            // 3) Map dữ liệu từ DTO sang Entity để lưu DB
            var product = new Product
            {
                Code = request.Code,
                Name = request.Name,
                Description = request.Description,
                Category = request.Category,
                Price = request.Price,
                Quantity = request.Quantity,
                Unit = request.Unit,
                MainImageUrl = request.MainImageUrl,
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            // 4) Lưu vào database
            var created = await _productRepository.AddProductAsync(product);

            // 5) Trả về DTO response cho FE
            return new ProductResponse
            {
                Id = created.Id,
                Code = created.Code,
                Name = created.Name,
                Description = created.Description,
                Category = created.Category,
                Price = created.Price,
                Quantity = created.Quantity,
                Unit = created.Unit,
                MainImageUrl = created.MainImageUrl,
                IsActive = created.IsActive,
                CreatedAt = created.CreatedAt,
                UpdatedAt = created.UpdatedAt
            };
        }

        public async Task<List<ProductListItemResponse>> GetAllAsync(string? keyword = null)
        {
            var products = await _productRepository.GetAllAsync(keyword);

            return products.Select(p => new ProductListItemResponse
            {
                Id = p.Id,
                Code = p.Code,
                Name = p.Name,
                Price = p.Price,
                Quantity = p.Quantity,
                MainImageUrl = p.MainImageUrl,
                IsActive = p.IsActive
            }).ToList();
        }

        public async Task<ProductResponse?> GetByIdAsync(int id)
        {
            var product = await _productRepository.GetByIdAsync(id);
            if (product == null)
                return null;

            return new ProductResponse
            {
                Id = product.Id,
                Code = product.Code,
                Name = product.Name,
                Description = product.Description,
                Category = product.Category,
                Price = product.Price,
                Quantity = product.Quantity,
                Unit = product.Unit,
                MainImageUrl = product.MainImageUrl,
                IsActive = product.IsActive,
                CreatedAt = product.CreatedAt,
                UpdatedAt = product.UpdatedAt
            };
        }

        public async Task<ProductResponse> UpdateAsync(int id, ProductUpdateRequest request)
        {
            if (request == null) throw new Exception("Request cannot be null");
            if (string.IsNullOrWhiteSpace(request.Code)) throw new Exception("Code is required");
            if (string.IsNullOrWhiteSpace(request.Name)) throw new Exception("Name is required");

            var product = await _productRepository.GetByIdAsync(id);
            if (product == null) throw new Exception("Product not found");

            product.Code = request.Code;
            product.Name = request.Name;
            product.Description = request.Description;
            product.Category = request.Category;
            product.Price = request.Price;
            product.Quantity = request.Quantity;
            product.Unit = request.Unit;
            product.MainImageUrl = request.MainImageUrl;
            product.IsActive = request.IsActive;
            product.UpdatedAt = DateTime.UtcNow;

            await _productRepository.UpdateAsync(product);

            return new ProductResponse
            {
                Id = product.Id,
                Code = product.Code,
                Name = product.Name,
                Description = product.Description,
                Category = product.Category,
                Price = product.Price,
                Quantity = product.Quantity,
                Unit = product.Unit,
                MainImageUrl = product.MainImageUrl,
                IsActive = product.IsActive,
                CreatedAt = product.CreatedAt,
                UpdatedAt = product.UpdatedAt
            };
        }

        public async Task DeleteAsync(int id)
        {
            var product = await _productRepository.GetByIdAsync(id);
            if (product == null)
                throw new Exception("Product not found");

            await _productRepository.DeleteAsync(product);
        }
    }
}