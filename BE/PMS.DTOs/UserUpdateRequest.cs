using System.ComponentModel.DataAnnotations;

namespace PMS.DTOs
{
    public class UserUpdateRequest
    {
        [Required]
        [StringLength(50)]
        public string UserName { get; set; } = null!;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = null!;

        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = null!;

        [StringLength(20)]
        public string? PhoneNumber { get; set; }

        public bool IsActive { get; set; }
    }
}
