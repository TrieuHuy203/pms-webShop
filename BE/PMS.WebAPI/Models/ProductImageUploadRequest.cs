using Microsoft.AspNetCore.Http;

namespace PMS.WebAPI.Models
{
    public class ProductImageUploadRequest
    {
        public IFormFile File { get; set; } = null!;
    }
}
