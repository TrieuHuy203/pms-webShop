using System.ComponentModel.DataAnnotations;

namespace PMS.DTOs
{
    public class LogoutRequest
    {
        [Required]
        public int UserId { get; set; }

        public string? Note { get; set; }
    }
}
