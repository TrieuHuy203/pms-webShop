using Microsoft.EntityFrameworkCore;
using PMS.DomainEntities;

namespace PMS.DAL
{
    /// <summary>
    /// DbContext = cầu nối giữa code C# và SQL Server Database
    /// EF Core dùng DbContext để tạo query SQL tự động
    /// </summary>
    public class ApplicationDbContext : DbContext
    {
        /// <summary>
        /// Constructor nhận options từ Dependency Injection
        /// </summary>
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        /// <summary>
        /// DbSet<User> = bảng Users trong database
        /// EF Core sẽ map User.cs → bảng Users
        /// </summary>
        public DbSet<User> Users { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<UserLog> UserLogs { get; set; }

        /// <summary>
        /// Cấu hình chi tiết bảng Users khi EF Core tạo database
        /// </summary>
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>(entity =>
            {
                // Primary key
                entity.HasKey(e => e.Id);

                // Id auto-increment
                entity.Property(e => e.Id)
                    .ValueGeneratedOnAdd();

                // UserName: required, max length 50, unique
                entity.Property(e => e.UserName)
                    .IsRequired()
                    .HasMaxLength(50);
                entity.HasIndex(e => e.UserName).IsUnique();

                // Email: required, max length 100, unique
                entity.Property(e => e.Email)
                    .IsRequired()
                    .HasMaxLength(100);
                entity.HasIndex(e => e.Email).IsUnique();

                // PasswordHash: required
                entity.Property(e => e.PasswordHash)
                    .IsRequired();

                // FullName: required, max length 100
                entity.Property(e => e.FullName)
                    .IsRequired()
                    .HasMaxLength(100);

                // PhoneNumber: optional, max length 20
                entity.Property(e => e.PhoneNumber)
                    .HasMaxLength(20);

                // IsActive: default true
                entity.Property(e => e.IsActive)
                    .HasDefaultValue(true);

                // CreatedDate: default GETUTCDATE()
                entity.Property(e => e.CreatedDate)
                    .HasDefaultValueSql("GETUTCDATE()");

                // LastModifiedDate: nullable
                entity.Property(e => e.LastModifiedDate);

                // Table name
                entity.ToTable("Users");
            });
            modelBuilder.Entity<Product>(entity =>
{
    entity.HasKey(e => e.Id);
    entity.Property(e => e.Id).ValueGeneratedOnAdd();

    entity.Property(e => e.Code).IsRequired().HasMaxLength(50);
    entity.HasIndex(e => e.Code).IsUnique();

    entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
    entity.Property(e => e.Description).HasMaxLength(1000);
    entity.Property(e => e.Category).HasMaxLength(100);
    entity.Property(e => e.Unit).HasMaxLength(50);
    entity.Property(e => e.MainImageUrl).HasMaxLength(500);

    entity.Property(e => e.Price).HasPrecision(18, 2);
    entity.Property(e => e.IsActive).HasDefaultValue(true);
    entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
    entity.Property(e => e.UpdatedAt);

    entity.ToTable("Products");
});

            modelBuilder.Entity<UserLog>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).ValueGeneratedOnAdd();

                entity.Property(e => e.Action)
                    .IsRequired()
                    .HasMaxLength(20);

                entity.Property(e => e.IpAddress)
                    .HasMaxLength(50);

                entity.Property(e => e.UserAgent)
                    .HasMaxLength(500);

                entity.Property(e => e.Note)
                    .HasMaxLength(255);

                entity.Property(e => e.CreatedAt)
                    .HasDefaultValueSql("GETUTCDATE()");

                entity.HasOne<User>()
                    .WithMany()
                    .HasForeignKey(e => e.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.ToTable("UserLogs");
            });
        }
    }
}