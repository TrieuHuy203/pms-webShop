using System;

namespace PMS.DomainEntities
{
    public class UserLog
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Action { get; set; } = null!;
        public string? IpAddress { get; set; }
        public string? UserAgent { get; set; }
        public string? Note { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
