namespace PMS.DTOs
{
    public class ProductListItemResponse
    {
        public int Id { get; set; }
        public string Code { get; set; } = null!;
        public string Name { get; set; } = null!;
        public decimal Price { get; set; }
        public int Quantity { get; set; }
        public string? MainImageUrl { get; set; }
        public bool IsActive { get; set; }
    }
}
